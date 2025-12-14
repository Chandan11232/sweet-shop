const mongoose = require('mongoose');

const sweetSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add a sweet name'],
            trim: true,
            index: true,
        },
        category: {
            type: String,
            required: [true, 'Please add a category'],
            trim: true,
            index: true,
        },
        price: {
            type: Number,
            required: [true, 'Please add a price'],
            min: [0, 'Price must be positive'],
            index: true,
        },
        quantity: {
            type: Number,
            required: [true, 'Please add a quantity'],
            min: [0, 'Quantity cannot be negative'],
            default: 0,
        },
        description: {
            type: String,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

const Sweet = mongoose.model('Sweet', sweetSchema);

module.exports = Sweet;
