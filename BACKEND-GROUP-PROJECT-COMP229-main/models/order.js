
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customer: {
        fullName: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        street: { type: String, required: true },
        city: { type: String, required: true },
        postalCode: { type: String, required: true }
    },

    product: {
        brand: { type: String, required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        image: { type: String, default: '' }
    },

    payment: {
        cardholderName: { type: String, required: true },
        cardNumberLastFour: { type: String, required: true },
        cardBrand: { type: String, required: true },
        expiryDate: { type: String, required: true },
        paymentStatus: {
            type: String,
            default: 'Test Payment'
        }
    },

    total: { type: Number, required: true },

    status: {
        type: String,
        default: 'Completed'
    }

}, {
    timestamps: true,
    collection: 'orders'
});

module.exports = mongoose.model('Order', orderSchema);
