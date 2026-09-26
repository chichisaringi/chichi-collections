import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  description: { type: String },
  images: [String],
  imagePublicIds: [String],
  sizes: [String],
  colors: [String],
  stock: { type: Number, default: 0 },
  isNewIn: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
})

const Product = mongoose.model('Product', productSchema)

export default Product