const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const traceMiddleware = require('./middlewares/traceMiddleware');
const authRoutes = require('./routes/authRoutes');
const addressRoutes = require('./routes/addressRoutes');
const orderRoutes = require('./routes/orderRoutes');
const walletRoutes = require('./routes/walletRoutes');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// 1. Global Middleware (Order matters: CORS and JSON first)
app.use(cors({
  origin: [
    'http://localhost:3000', 
    'http://127.0.0.1:3000',
    'http://localhost:3001',
    'http://127.0.0.1:3001'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(traceMiddleware);

// 2. Connection
connectDB();

// 3. Middlewares (Now applied per-route or per-router)

// 4. Routes
app.use('/auth', authRoutes);
app.use('/addresses', addressRoutes);
app.use('/orders', orderRoutes);
app.use('/wallet', walletRoutes);
app.use('/products', productRoutes);

// 5. Error Handler
app.use(errorHandler);

module.exports = app;
