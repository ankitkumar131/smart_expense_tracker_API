const expenseService = require('../services/expenseService');

async function addExpense(req, res, next) {
  try {
    const newExpense = await expenseService.createExpense(req.body);

    res.status(201).json({
      success: true,
      message: 'Expense created successfully',
      data: newExpense
    });
  } catch (error) {
    next(error);
  }
}

module.exports = addExpense;
