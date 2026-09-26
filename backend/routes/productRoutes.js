import express from 'express'
import Product from '../models/Product.js'
import upload from '../middleware/upload.js'
import adminAuth from '../middleware/adminAuth.js'
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/uploadToCloudinary.js'

const router = express.Router()

// Runs multer, but sends a clean error back if the file is too big / not an image
const handleUpload = (req, res, next) => {
  upload.array('images', 5)(req, res, (err) => {
    if (err) return res.status(400).json({ message: err.message })
    next()
  })
}

router.get('/', async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    res.json(product)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Used by the admin login screen to check the password
router.post('/admin-check', adminAuth, (req, res) => {
  res.json({ ok: true })
})

// Add product (admin)
router.post('/', adminAuth, handleUpload, async (req, res) => {
  let uploaded = []
  try {
    const { name, price, category, description, stock, isNewIn, sizes, colors } = req.body

    if (!name || !price || !category) {
      return res.status(400).json({ message: 'Name, price and category are required' })
    }

    // Upload every image to Cloudinary
    uploaded = await Promise.all(
      (req.files || []).map(file => uploadToCloudinary(file.buffer))
    )

    const product = await Product.create({
      name,
      price: Number(price),
      category,
      description,
      stock: Number(stock) || 0,
      isNewIn: isNewIn === 'true',
      sizes: sizes ? JSON.parse(sizes) : [],
      colors: colors ? colors.split(',').map(c => c.trim()).filter(Boolean) : [],
      images: uploaded.map(r => r.secure_url),
      imagePublicIds: uploaded.map(r => r.public_id),
    })

    res.json(product)
  } catch (err) {
    // If saving failed, remove the images we just uploaded so they don't pile up
    await Promise.all(uploaded.map(r => deleteFromCloudinary(r.public_id).catch(() => {})))
    res.status(500).json({ message: err.message })
  }
})

// Delete product (admin)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })

    await Promise.all(
      (product.imagePublicIds || []).map(id => deleteFromCloudinary(id).catch(() => {}))
    )
    await product.deleteOne()

    res.json({ message: 'Product deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router