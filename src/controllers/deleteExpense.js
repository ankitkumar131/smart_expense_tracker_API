const expenseService = require('../services/expenseService');

async function deleteExpense(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await expenseService.deleteExpense(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: `Expense with ID '${id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
      data: deleted
    });
  } catch (error) {
    next(error);
  }
}

module.exports = deleteExpense;
