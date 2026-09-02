import express from 'express'
import Product from '../models/Product.js'


const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:id',async (req,res) => {
  try{
    const product = await Product.findById(req.params.id)
    res.json(product)

  } catch (err) {
      res.status(500).json({ message: err.message })
  }
})

// Add Product(Admin)
router.post('/', async (req,res) => {
  try {
    const product =await Product.create(req.body)
    res.json(product)

  } catch (err) {
      res.status(500).json({message: err.message })
  }
})

//Delete product(admin)
router.delete('/:id',async (req,res) => {
  try {
    await Product.findByIdAndDelete(req.params.id)
    res.json({message: 'Product deleted'})

  } catch (err) {
    res.status(500).json({message: err.message })
  }
})

export default router