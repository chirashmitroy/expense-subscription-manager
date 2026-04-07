const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const goalController = require('../controllers/goalController');

router.post('/', auth, goalController.createGoal);
router.get('/', auth, goalController.getGoals);
router.post('/:id/add', auth, goalController.addToGoal);
router.post('/:id/withdraw', auth, goalController.withdrawFromGoal);
router.put('/:id', auth, goalController.updateGoal);
router.delete('/:id', auth, goalController.deleteGoal);
router.get('/stats', auth, goalController.getGoalStats);

module.exports = router;