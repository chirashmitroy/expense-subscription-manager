const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const pdfController = require('../controllers/pdfController');

router.get('/expense-report', auth, pdfController.generateExpenseReport);

module.exports = router;