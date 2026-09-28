import express from 'express'
import axios from 'axios'
import mongoose from 'mongoose'
import jwt from 'jsonwebtoken'
import Order from '../models/Order.js'

const router = express.Router()

const PESAPAL_BASE = process.env.PESAPAL_ENV === 'production'
  ? 'https://pay.pesapal.com/v3'
  : 'https://cybqa.pesapal.com/pesapalv3'

const JSON_HEADERS = { 'Content-Type': 'application/json', 'Accept': 'application/json' }

// Same login check as in orderRoutes
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token' })
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decoded.id
    next()
  } catch {
    res.status(401).json({ message: 'Invalid token' })
  }
}

// Ask Pesapal for a temporary access token
const getToken = async () => {
  const res = await axios.post(`${PESAPAL_BASE}/api/Auth/RequestToken`, {
    consumer_key: process.env.PESAPAL_CONSUMER_KEY,
    consumer_secret: process.env.PESAPAL_CONSUMER_SECRET
  }, { headers: JSON_HEADERS })
  return res.data.token
}

// Tell Pesapal where to send "payment received" notifications (IPN).
// Cached so we only register once per server start.
let cachedIpnId = null
const getIpnId = async (token) => {
  if (cachedIpnId) return cachedIpnId
  const res = await axios.post(`${PESAPAL_BASE}/api/URLSetup/RegisterIPN`, {
    url: `${process.env.BACKEND_URL}/api/pesapal/ipn`,
    ipn_notification_type: 'GET'
  }, { headers: { ...JSON_HEADERS, Authorization: `Bearer ${token}` } })
  cachedIpnId = res.data.ipn_id
  return cachedIpnId
}

// Start a payment for an order that already exists in the database
router.post('/submit-order', auth, async (req, res) => {
  try {
    const { orderId } = req.body
    if (!mongoose.isValidObjectId(orderId)) {
      return res.status(400).json({ message: 'Invalid order' })
    }

    const order = await Order.findById(orderId)
    if (!order || String(order.userId) !== String(req.userId)) {
      return res.status(404).json({ message: 'Order not found' })
    }
    if (order.status === 'paid') {
      return res.status(400).json({ message: 'This order is already paid' })
    }

    const details = order.customerDetails || {}
    const email = details.email && details.email.includes('@') ? details.email : undefined

    const token = await getToken()
    const ipn_id = await getIpnId(token)

    const response = await axios.post(`${PESAPAL_BASE}/api/Transactions/SubmitOrderRequest`, {
      id: String(order._id),          // comes back to us later as merchant_reference
      currency: 'KES',
      amount: order.total,            // the real total, from the database
      description: 'Chichi Collections order',
      callback_url: `${process.env.FRONTEND_URL}/account`,
      notification_id: ipn_id,
      billing_address: {
        phone_number: details.phone,
        email_address: email,
        first_name: details.firstName,
        last_name: details.lastName
      }
    }, { headers: { ...JSON_HEADERS, Authorization: `Bearer ${token}` } })

    if (!response.data.redirect_url) {
      console.error('Pesapal did not return a redirect_url:', response.data)
      return res.status(502).json({ message: 'Could not start the payment' })
    }

    res.json({ redirect_url: response.data.redirect_url })
  } catch (err) {
    console.error(err?.response?.data || err.message)
    res.status(500).json({ message: 'Could not start the payment' })
  }
})

// Pesapal calls this when a payment status changes
router.get('/ipn', async (req, res) => {
  const { OrderTrackingId, OrderMerchantReference, OrderNotificationType } = req.query

  try {
    if (!OrderTrackingId) return res.sendStatus(400)

    // Never trust the notification itself: ask Pesapal what really happened
    const token = await getToken()
    const response = await axios.get(`${PESAPAL_BASE}/api/Transactions/GetTransactionStatus`, {
      params: { orderTrackingId: OrderTrackingId },
      headers: { Accept: 'application/json', Authorization: `Bearer ${token}` }
    })
    const tx = response.data

    if (tx.payment_status_description === 'Completed' && mongoose.isValidObjectId(tx.merchant_reference)) {
      const order = await Order.findById(tx.merchant_reference)

      if (order && order.status !== 'paid' && Number(tx.amount) >= order.total) {
        order.status = 'paid'
        await order.save()
        console.log('Payment confirmed for order:', order._id)
      }
    }

    // Reply in the format Pesapal expects
    res.status(200).json({
      orderNotificationType: OrderNotificationType,
      orderTrackingId: OrderTrackingId,
      orderMerchantReference: OrderMerchantReference,
      status: 200
    })
  } catch (err) {
    console.error(err?.response?.data || err.message)
    res.sendStatus(500)   // Pesapal will retry
  }
})

export default router