import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import productRoutes from './routes/productRoutes.js'
import authRoutes from './routes/authRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import pesapalRoutes from './routes/pesapalRoutes.js'

dotenv.config ()
 const app =express()
 app.use(cors())
 app.use(express.json())
 app.use('/api/products', productRoutes)
 app.use('/api/auth', authRoutes)
 app.use('/api/orders', orderRoutes)
 app.use('/api/pesapal', pesapalRoutes)

 mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MOngoDB'))
  .catch((err) => console.log('Error connecting:',err))

app.get('/',(req,res) =>{
    res.send('Chichi Collections API is running')
})

app.listen(5000, () => {
    console.log('Server running on port 5000')
})