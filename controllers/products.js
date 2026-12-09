
let ProductsModel = require('../models/product');

// Creates a new product listing.
module.exports.create = async function (req, res, next) {
    try {
        let newProduct = ProductsModel(req.body);
        newProduct.seller = req.user.id;
        newProduct.status = "Available";

        let result = await ProductsModel.create(newProduct);

        console.log(result);

        res.status(201).json({
            success: true,
            message: "Product added successfully.",
            data: result
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};

// Retrieves all available products for public visitors.
module.exports.getAll = async function (req, res, next) {
    try {
        let list = await ProductsModel.find({
            status: "Available",
            availableFrom: { $lte: new Date() },
            $or: [
                { expiryDate: null },
                { expiryDate: { $gte: new Date() } }
            ]
        });

        res.json({
            success: true,
            message: "Products list retrieved successfully.",
            data: list
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};

// Retrieves one product by ID.
module.exports.getByID = async function (req, res, next) {
    try {
        let result = await ProductsModel.findById(req.params.id);

        if (!result) {
            throw new Error('Product not found.');
        }

        res.json({
            success: true,
            message: 'Product retrieved successfully.',
            data: result
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};

// Updates a product belonging to the logged-in seller.
module.exports.update = async function (req, res, next) {
    try {
        let productId = req.params.id;

        let updateFields = {
            title: req.body.title,
            brand: req.body.brand,
            category: req.body.category,
            subcategory: req.body.subcategory,
            price: req.body.price,
            size: req.body.size,
            condition: req.body.condition,
            description: req.body.description,
            image: req.body.image,
            availableFrom: req.body.availableFrom,
            expiryDate: req.body.expiryDate
        };

        // Remove fields that were not supplied.
        Object.keys(updateFields).forEach((key) => {
            if (updateFields[key] === undefined) {
                delete updateFields[key];
            }
        });

        // Only allow valid status changes.
        if (req.body.status !== undefined) {
            if (!['Available', 'Disabled'].includes(req.body.status)) {
                throw new Error('Invalid product status.');
            }

            updateFields.status = req.body.status;
        }

        let result = await ProductsModel.updateOne(
            {
                _id: productId,
                seller: req.user.id
            },
            {
                $set: updateFields
            },
            {
                runValidators: true
            }
        );

        console.log(result);

        if (result.matchedCount > 0) {
            res.json({
                success: true,
                message: "Product updated successfully."
            });
        } else {
            throw new Error(
                'Product not updated. Are you sure it exists and belongs to you?'
            );
        }

    } catch (error) {
        console.log(error);
        next(error);
    }
};

// Disables a product instead of permanently deleting it.
module.exports.disable = async function (req, res, next) {
    try {
        let productId = req.params.id;

        let result = await ProductsModel.updateOne(
            {
                _id: productId,
                seller: req.user.id
            },
            {
                $set: {
                    status: "Disabled"
                }
            }
        );

        console.log(result);

        if (result.matchedCount > 0) {
            res.json({
                success: true,
                message: "Product disabled successfully."
            });
        } else {
            throw new Error(
                'Product not disabled. Are you sure it exists and belongs to you?'
            );
        }

    } catch (error) {
        console.log(error);
        next(error);
    }
};

// Retrieves products belonging to the logged-in seller.
module.exports.getMine = async function (req, res, next) {
    try {
        let list = await ProductsModel.find({
            seller: req.user.id
        });

        res.json({
            success: true,
            message: "My products retrieved successfully.",
            data: list
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};
