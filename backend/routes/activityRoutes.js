const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');
const authenticate = require('../middleware/auth');

// All activity routes require authentication
router.use(authenticate);

router.get('/', activityController.getActivity);
router.post('/view', activityController.trackView);

module.exports = router;
