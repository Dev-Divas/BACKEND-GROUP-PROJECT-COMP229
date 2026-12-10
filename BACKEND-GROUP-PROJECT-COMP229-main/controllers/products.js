
const ProductsModel = require('../models/product');
const ProductHistoryModel = require('../models/productHistory');

// Create product
module.exports.create = async function (req, res, next) {
    try {
        const productData = {
            title: req.body.title,
            brand: req.body.brand,
            category: req.body.category,
            size: req.body.size,
            price: req.body.price,
            condition: req.body.condition,
            description: req.body.description,
            image: req.body.image,
            availableFrom: req.body.availableFrom,
            expiryDate: req.body.expiryDate || null,
            seller: req.user.id,
            status: 'Available'
        };

        const result = await ProductsModel.create(productData);

        await ProductHistoryModel.create({
            product: result._id,
            changedBy: req.user.id,
            action: 'Created',
            changes: {
                description: 'Product created',
                newValues: result.toObject()
            }
        });

        res.status(201).json({
            success: true,
            message: 'Product added successfully.',
            data: result
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


// Get all available products
module.exports.getAll = async function (req, res, next) {
    try {
        const products = await ProductsModel.find({
            status: 'Available'
        });

        res.json({
            success: true,
            message: 'Products list retrieved successfully.',
            data: products
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


// Get products belonging to logged-in seller
module.exports.getMine = async function (req, res, next) {
    try {
        const products = await ProductsModel.find({
            seller: req.user.id
        }).sort({ createdAt: -1 });

        res.json({
            success: true,
            message: 'My products retrieved successfully.',
            data: products
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


// Get product by ID
module.exports.getByID = async function (req, res, next) {
    try {
        const product = await ProductsModel.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found.'
            });
        }

        res.json({
            success: true,
            message: 'Product retrieved successfully.',
            data: product
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


// Update product
module.exports.update = async function (req, res, next) {
    try {
        const product = await ProductsModel.findOne({
            _id: req.params.id,
            seller: req.user.id
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found or it does not belong to you.'
            });
        }

        const fields = [
            'title',
            'brand',
            'category',
            'size',
            'price',
            'condition',
            'description',
            'image',
            'availableFrom',
            'expiryDate'
        ];

        const oldValues = {};
        const newValues = {};

        fields.forEach((field) => {
            if (req.body[field] !== undefined) {
                oldValues[field] = product[field];

                newValues[field] =
                    field === 'expiryDate' && !req.body[field]
                        ? null
                        : req.body[field];

                product[field] = newValues[field];
            }
        });

        await product.save();

        await ProductHistoryModel.create({
            product: product._id,
            changedBy: req.user.id,
            action: 'Updated',
            changes: {
                description: 'Product updated',
                oldValues,
                newValues
            }
        });

        res.json({
            success: true,
            message: 'Product updated successfully.',
            data: product
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


// Disable product
module.exports.disable = async function (req, res, next) {
    try {
        const product = await ProductsModel.findOneAndUpdate(
            {
                _id: req.params.id,
                seller: req.user.id
            },
            {
                $set: {
                    status: 'Disabled'
                }
            },
            {
                new: true
            }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found or it does not belong to you.'
            });
        }

        await ProductHistoryModel.create({
            product: product._id,
            changedBy: req.user.id,
            action: 'Disabled',
            changes: {
                description: 'Product disabled',
                newValues: {
                    status: 'Disabled'
                }
            }
        });

        res.json({
            success: true,
            message: 'Product disabled successfully.'
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


// Get product history
module.exports.getProductHistory = async function (req, res, next) {
    try {
        const product = await ProductsModel.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found.'
            });
        }

        const history = await ProductHistoryModel.find({
            product: req.params.id
        })
            .populate('changedBy', 'username')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            message: 'Product history retrieved successfully.',
            data: history
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};
