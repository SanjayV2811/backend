const { text } = require('express');
const mongoose = require('mongoose');

const procuctSchema = new mongoose.Schema({
    name: { type: String, required: true },
    image : { type: String, required: false },
    description: { type: String, required: false },
    price: { type: Number, required: true },
    category: { type: String, required: false },
    discount : { type: Number, default: 0 },
    bgColor: { type: String, default: '#FFFFFF' },
    panelColor: { type: String, default: '#FFFFFF' },
    textColor: { type: String, default: '#000000' },
});

const Product = mongoose.model('Product', procuctSchema);
module.exports = Product;