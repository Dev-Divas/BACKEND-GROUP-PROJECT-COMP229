
const express = require('express');
const cors = require('cors');

const app = express();

const authRoutes = require('../routes/authRoutes');
const productsRoutes = require('../routes/products');
const ordersRoutes = require('../routes/orders');

// Allow local development and deployed frontend.
const allowedOrigins = [
    'http://localhost:5173',
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);

app.get('/', (req, res) => {
    res.send('Luxury Marketplace API Running');
});

module.exports = app;
