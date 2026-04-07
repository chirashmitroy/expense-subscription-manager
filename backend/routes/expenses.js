const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const expenseController = require('../controllers/expenseController');

router.post('/', auth, expenseController.addExpense);
router.get('/', auth, expenseController.getExpenses);
router.put('/:id', auth, expenseController.updateExpense);
router.delete('/:id', auth, expenseController.deleteExpense);

router.post('/recurring', auth, expenseController.createRecurring);
router.get('/recurring', auth, expenseController.getRecurring);
router.delete('/recurring/:id', auth, expenseController.deleteRecurring);

module.exports = router;