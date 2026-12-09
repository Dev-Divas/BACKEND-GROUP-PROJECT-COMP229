
const express = require('express');
const router = express.Router();

const {
    create,
    getAll,
    getByID,
    update,
    disable,
    getMine
} = require('../controllers/products');

const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getAll);

// Protected routes
router.get('/mine', protect, getMine);
router.post('/', protect, create);
router.put('/:id', protect, update);
router.put('/:id/disable', protect, disable);

// Keep this route after /mine
router.get('/:id', getByID);

module.exports = router;
