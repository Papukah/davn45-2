const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    brand: String,
    category: String,
    price: { type: Number, min: 0 },
    stockAmount: { type: Number, min: 0 },
    isOnSale: { type: Boolean, default: false },
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;