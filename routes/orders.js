
const express = require('express');
const router = express.Router();

const {
    create,
    getMyOrders,
    getByID
} = require('../controllers/orders');

const { protect } = require('../middleware/authMiddleware');

// Protected routes
router.post('/', protect, create);

// IMPORTANT: Keep /mine BEFORE /:id
router.get('/mine', protect, getMyOrders);

router.get('/:id', protect, getByID);

module.exports = router;
