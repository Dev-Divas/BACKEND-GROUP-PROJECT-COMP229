
const Order = require('../models/order');

exports.createOrder = async (req, res) => {
    try {
        const {
            fullName,
            email,
            phone,
            street,
            city,
            postalCode,
            product,
            payment
        } = req.body;

        if (
            !fullName || !email || !phone ||
            !street || !city || !postalCode ||
            !product || !payment
        ) {
            return res.status(400).json({
                message: 'Please complete all fields.'
            });
        }

        const price = Number(product.price);

        if (!Number.isFinite(price) || price <= 0) {
            return res.status(400).json({
                message: 'Invalid product price.'
            });
        }

        if (
            !payment.cardholderName ||
            !/^\d{4}$/.test(payment.cardNumberLastFour) ||
            !payment.cardBrand ||
            !payment.expiryDate
        ) {
            return res.status(400).json({
                message: 'Invalid test payment information.'
            });
        }

        const order = await Order.create({
            customer: {
                fullName,
                email,
                phone,
                street,
                city,
                postalCode
            },

            product: {
                brand: product.brand,
                name: product.name,
                price,
                image: product.image || ''
            },

            payment: {
                cardholderName: payment.cardholderName,
                cardNumberLastFour: payment.cardNumberLastFour,
                cardBrand: payment.cardBrand,
                expiryDate: payment.expiryDate,
                paymentStatus: 'Test Payment'
            },

            total: price,
            status: 'Completed'
        });

        res.status(201).json({
            message: 'Order saved successfully!',
            order
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Could not save order.'
        });
    }
};
