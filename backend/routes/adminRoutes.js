const express = require('express');
const router = express.Router();
const { getPendingProperties, approveProperty, rejectProperty } = require('../controllers/adminController');
const { protect, authorizeRole } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorizeRole('admin'));

router.get('/properties/pending', getPendingProperties);
router.put('/properties/approve/:id', approveProperty);
router.put('/properties/reject/:id', rejectProperty);

module.exports = router;
