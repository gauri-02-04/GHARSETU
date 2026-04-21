const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    title: { type: String, required: true },
    price: { 
        type: Number, 
        required: true,
        enum: [500000, 1000000, 2500000, 5000000, 10000000] // Represents bucket bounds
    },
    city: { 
        type: String, 
        required: true,
        enum: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Aurangabad']
    },
    area: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    propertyType: { 
        type: String, 
        required: true,
        enum: ['1BHK', '2BHK', '3BHK', 'Villa', 'Apartment']
    },
    purpose: { type: String, required: true, enum: ['buy', 'rent'] },
    phone: { 
        type: String, 
        required: true,
        match: [/^\d{10}$/, 'Phone must be exactly 10 digits']
    },
    email: { 
        type: String, 
        required: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email format']
    },
    isVerified: { type: Boolean, default: false },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);
