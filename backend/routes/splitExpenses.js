const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const splitExpenseController = require('../controllers/splitExpenseController');

router.post('/', auth, splitExpenseController.createSplitExpense);
router.get('/', auth, splitExpenseController.getSplitExpenses);
router.post('/settle', auth, splitExpenseController.settleSplit);
router.delete('/:id', auth, splitExpenseController.deleteSplitExpense);
router.get('/summary', auth, splitExpenseController.getSummary);

module.exports = router;