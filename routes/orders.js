
const express = require('express');
const router = express.Router();

const {
    create,
    getMyOrders,
    getByID
} = require('../controllers/orders');

const { protect } = require('../middleware/authMiddleware');

// Place an order
router.post('/', protect, create);

// Get all orders for the logged-in user
router.get('/', protect, getMyOrders);

// Get one order by ID
router.get('/:id', protect, getByID);

module.exports = router;
