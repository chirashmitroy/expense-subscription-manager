const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const budgetController = require('../controllers/budgetController');

router.post('/set', auth, budgetController.setBudget);
router.get('/', auth, budgetController.getBudget);

module.exports = router;