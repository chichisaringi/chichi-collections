import express from 'express'
import mongoose from 'mongoose'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import jwt from 'jsonwebtoken'
import adminAuth from '../middleware/adminAuth.js'
import {SHIPPING_ZONES } from '../config/shippingZones.js'
import revenueAuth from '../middleware/revenueAuth.js'

const router = express.Router()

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

// Place order
router.post('/', auth, async (req, res) => {
  try {
     const { items, shippingId, customerDetails } = req.body
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' })
    }

    if (!items.every(i => mongoose.isValidObjectId(i.productId))) {
      return res.status(400).json({ message: 'Invalid item in cart' })
    }


    const zone = SHIPPING_ZONES.find(z => z.id === shippingId)
      if (!zone) {
    return res.status(400).json({ message: 'Please choose a valid shipping method' })
    }
    const shippingMethod = zone.label
    const shipping = zone.price
    
    // Get the real products from the database in one query
    const products = await Product.find({ _id: { $in: items.map(i => i.productId) } })
    const productMap = new Map(products.map(p => [p._id.toString(), p]))

    let subtotal = 0
    const cleanItems = []

    for (const item of items) {
      const product = productMap.get(String(item.productId))
      if (!product) {
        return res.status(400).json({ message: `${item.name || 'An item'} is no longer available` })
      }

      const quantity = Number(item.quantity)
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
        return res.status(400).json({ message: 'Invalid quantity in cart' })
      }

      subtotal += product.price * quantity
      cleanItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,   // real price from the database
        size: item.size,
        color: item.color,
        quantity
      })
    }

    const total = subtotal + shipping

    const order = await Order.create({
      userId: req.userId,
      items: cleanItems,
      total,
      shippingMethod,
      shippingCost: shipping,
      customerDetails
    })

    const itemsList = cleanItems.map(i => `• ${i.name} (Size: ${i.size}, Color: ${i.color}, Qty: ${i.quantity})`).join('\n')
    const message = `🛍️ NEW ORDER!\n\nOrder ID: ${order._id}\n\nCustomer: ${customerDetails?.firstName} ${customerDetails?.lastName}\nPhone: ${customerDetails?.phone}\nMpesa No: ${customerDetails?.mpesaPhone}\n\nItems:\n${itemsList}\n\nShipping: ${shippingMethod}\nShipping Cost: KSh ${shipping}\n\nTOTAL: KSh ${total}\n\nCheck admin for full details.`
    const whatsappUrl = `https://wa.me/254720593953?text=${encodeURIComponent(message)}`

    res.json({ order, whatsappUrl })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Get user orders
router.get('/my', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Get all orders (admin only)
router.get('/all', adminAuth, async (req, res) => {
  try {
    const orders = await Order.find().populate('userId', 'name email').sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Used by the revenue tab to check the password
router.post('/revenue-check', revenueAuth, (req, res) => {
  res.json({ ok: true })
})
export default router