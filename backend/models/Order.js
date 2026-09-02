import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      name: String,
      price: Number,
      quantity: Number,
      size: String,
      color: String
    }
  ],
  total: { type: Number, required: true },
  status: { type: String, default: 'pending' },
  mpesaRef: { type: String },
  shippingMethod: { type: String },
  shippingCost: { type: Number, default: 0 },
  customerDetails: {
    firstName: String,
    lastName: String,
    phone: String,
    email: String,
    address: String,
    apartment: String,
    city: String,
    postalCode: String,
    country: String,
    mpesaPhone: String
  },
  createdAt: { type: Date, default: Date.now }
})

const Order = mongoose.model('Order', orderSchema)
export default Order