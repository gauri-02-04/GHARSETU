const Property = require('../models/Property');

const getProperties = async (req, res) => {
    try {
        const { city, priceBucket, propertyType, purpose } = req.query;
        let query = { status: 'approved' }; 
        
        if (city) query.city = city;
        if (propertyType) query.propertyType = propertyType;
        if (purpose) query.purpose = purpose;
        if (priceBucket) query.price = Number(priceBucket); // match exactly via enum

        // Sorting correctly by price, and then descending creation date (proxy for city grouping or standard index)
        const properties = await Property.find(query).sort({ city: 1, price: 1 });
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/properties/my-properties (Owner View)
const getMyProperties = async (req, res) => {
    try {
        const properties = await Property.find({ owner: req.user.id });
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/properties/:id
const getPropertyById = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id).populate('owner', 'name email');
        if (property) {
            res.json(property);
        } else {
            res.status(404).json({ message: 'Property not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST /api/properties
const createProperty = async (req, res) => {
    try {
        const { title, price, city, area, description, image, propertyType, purpose, phone, email } = req.body;
        
        const property = new Property({
            title, price: Number(price), city, area, description, image, propertyType, purpose, phone, email,
            owner: req.user.id,
            status: 'pending',
            isVerified: false
        });

        const createdProperty = await property.save();
        res.status(201).json(createdProperty);
    } catch (error) {
        res.status(400).json({ message: error.message }); // 400 for validation errors
    }
};

// DELETE /api/properties/:id
const deleteProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (property) {
            if (property.owner.toString() !== req.user.id && req.user.role !== 'admin') {
                return res.status(401).json({ message: 'User not authorized to delete this property' });
            }
            await property.deleteOne();
            res.json({ message: 'Property removed' });
        } else {
            res.status(404).json({ message: 'Property not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getProperties, getMyProperties, getPropertyById, createProperty, deleteProperty };
