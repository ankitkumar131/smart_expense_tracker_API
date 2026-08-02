const express = require('express');
const router = express.Router();
const {
  getAllExpenses,
  getExpenseById,
  addExpense,
  deleteExpense,
  getSummary,
  searchExpenses
} = require('../controllers');
const { validateExpense } = require('../middleware/validateExpense');

router.get('/summary', getSummary);
router.get('/search', searchExpenses);
router.get('/', getAllExpenses);
router.get('/:id', getExpenseById);
router.post('/', validateExpense, addExpense);
router.delete('/:id', deleteExpense);

module.exports = router;
