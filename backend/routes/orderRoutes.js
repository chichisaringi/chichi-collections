import express from 'express'
import Order from '../models/Order.js'
import jwt from 'jsonwebtoken'
import adminAuth from '../middleware/adminAuth.js'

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
    const { items, total, shippingMethod, shippingCost, customerDetails } = req.body
    const order = await Order.create({
      userId: req.userId,
      items,
      total,
      shippingMethod,
      shippingCost,
      customerDetails
    })

    const itemsList = items.map(i => `• ${i.name} (Size: ${i.size}, Color: ${i.color}, Qty: ${i.quantity})`).join('\n')
    const message = `🛍️ NEW ORDER!\n\nOrder ID: ${order._id}\n\nCustomer: ${customerDetails?.firstName} ${customerDetails?.lastName}\nPhone: ${customerDetails?.phone}\nMpesa No: ${customerDetails?.mpesaPhone}\n\nItems:\n${itemsList}\n\nShipping: ${shippingMethod}\nShipping Cost: KSh ${shippingCost}\n\nTOTAL: KSh ${total}\n\nCheck admin for full details.`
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

export default router