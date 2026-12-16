
const express = require('express');
const cors = require('cors');

const app = express();

const authRoutes = require('../routes/authRoutes');
const productsRoutes = require('../routes/products');
const ordersRoutes = require('../routes/orders');

const allowedOrigins = [
    'http://localhost:5173',
    'https://frontend-group-project-comp229-0.onrender.com'
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    }
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);

app.get('/', (req, res) => {
    res.send('Luxury Marketplace API Running');
});

module.exports = app;
