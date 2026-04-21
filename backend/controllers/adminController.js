const Property = require('../models/Property');

// GET /api/admin/properties/pending
const getPendingProperties = async (req, res) => {
    try {
        const properties = await Property.find({ status: 'pending' }).populate('owner', 'name email');
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// PUT /api/admin/properties/approve/:id
const approveProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (property) {
            property.status = 'approved';
            property.isVerified = true;
            await property.save();
            res.json({ message: 'Property approved successfully', property });
        } else {
            res.status(404).json({ message: 'Property not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// PUT /api/admin/properties/reject/:id
const rejectProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (property) {
            property.status = 'rejected';
            await property.save();
            res.json({ message: 'Property rejected successfully', property });
        } else {
            res.status(404).json({ message: 'Property not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getPendingProperties, approveProperty, rejectProperty };
