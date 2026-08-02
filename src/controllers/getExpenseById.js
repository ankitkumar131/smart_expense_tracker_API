const expenseService = require('../services/expenseService');

async function getExpenseById(req, res, next) {
  try {
    const { id } = req.params;
    const expense = await expenseService.getExpenseById(id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: `Expense with ID '${id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      data: expense
    });
  } catch (error) {
    next(error);
  }
}

module.exports = getExpenseById;
