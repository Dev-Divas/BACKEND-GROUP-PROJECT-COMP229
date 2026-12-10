
let OrderModel = require('../models/order');
let ProductsModel = require('../models/product');

module.exports.create = async function (req, res, next) {
    try {

        let product = await ProductsModel.findOne({
            _id: req.body.productId,
            status: "Available"
        });

        if (!product) {
            throw new Error('Product not found or is no longer available.');
        }

        // Prevent customers from purchasing their own products.
        if (product.seller.toString() === req.user.id) {
            throw new Error('You cannot purchase your own product.');
        }

        // Builds a new order using the product and logged-in user.
        let newOrder = {
            buyer: req.user.id,
            product: product._id,
            seller: product.seller,
            shippingInformation: req.body.shippingInformation,
            totalPrice: product.price
        };

        // Creates the order in MongoDB.
        let result = await OrderModel.create(newOrder);

        console.log(result);

        res.status(201).json({
            success: true,
            message: "Order placed successfully.",
            data: result
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


// Retrieves all orders belonging to the logged-in customer.
module.exports.getMyOrders = async function (req, res, next) {
    try {

        let list = await OrderModel.find({
            buyer: req.user.id
        })
        .populate('product')
        .populate('seller', 'username email');

        res.json({
            success: true,
            message: "Orders retrieved successfully.",
            data: list
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


// Retrieves one order belonging to the logged-in customer.
module.exports.getByID = async function (req, res, next) {
    try {

        let order = await OrderModel.findOne({
            _id: req.params.id,
            buyer: req.user.id
        })
        .populate('product')
        .populate('seller', 'username email');

        if (!order) {
            throw new Error('Order not found.');
        }

        res.json({
            success: true,
            message: "Order retrieved successfully.",
            data: order
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};
