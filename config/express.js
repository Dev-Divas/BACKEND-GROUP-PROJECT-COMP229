const express = require('express');
const cors = require('cors');

const app = express();

const authRoutes = require('../routes/authRoutes');
const productsRoutes = require('../routes/products');
const ordersRoutes = require('../routes/orders');

// Enable requests from the React frontend
app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://frontend-group-project-comp229-33dp.onrender.com'
    ]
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

app.get('/', (req, res) => {
    res.send('Luxury Marketplace API Running');
});

module.exports = app;