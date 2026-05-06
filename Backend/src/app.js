import express from 'express'
import authRoutes from './routes/auth.routes.js'
import orderRoutes from './routes/order.routes.js'

const app = express()

// middlewares
app.use(express.json())


// routes
app.use('/api/auth', authRoutes)
app.use('/api/orders', orderRoutes)



export default app;