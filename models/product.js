
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        brand: {
            type: String,
            required: true,
            trim: true
        },
        category: {
            type: String,
            required: true,
            enum: ['Bags', 'Clothing', 'Shoes', 'Accessories']
        },
        size: {
            type: String,
            required: true,
            trim: true
        },
        subcategory: {
            type: String,
            required: true
        },
        size: {
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        condition: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        image: {
            type: String,
            required: true
        },
        availableFrom: {
            type: Date,
            required: true
        },
        expiryDate: {
            type: Date,
            default: null
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        status: {
            type: String,
            enum: ['Available', 'Sold', 'Disabled'],
            default: 'Available'
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Product', ProductSchema, 'listings');
