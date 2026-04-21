const express = require('express');
const router = express.Router();
const { getProperties, getMyProperties, getPropertyById, createProperty, deleteProperty } = require('../controllers/propertyController');
const { protect, authorizeRole } = require('../middleware/authMiddleware');

router.route('/')
    .get(getProperties)
    .post(protect, authorizeRole('owner'), createProperty);

router.route('/my-properties')
    .get(protect, authorizeRole('owner'), getMyProperties);

router.route('/:id')
    .get(getPropertyById)
    .delete(protect, deleteProperty);

module.exports = router;
