
const express = require('express');
const router = express.Router();

const {
    create,
    getAll,
    getMine,
    getByID,
    update,
    disable,
    getProductHistory
} = require('../controllers/products');

const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getAll);

// Protected routes
// Keep /mine before /:id
router.get('/mine', protect, getMine);
router.get('/:id/history', protect, getProductHistory);
router.get('/:id', getByID);

router.post('/', protect, create);
router.put('/:id', protect, update);
router.put('/:id/disable', protect, disable);

module.exports = router;
