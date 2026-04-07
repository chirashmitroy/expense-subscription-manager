const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const dashboardController = require('../controllers/dashboardController');

router.get('/monthly', auth, dashboardController.getMonthlyData);

module.exports = router;