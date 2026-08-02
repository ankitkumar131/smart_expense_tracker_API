const expenseService = require('../services/expenseService');

async function getSummary(req, res, next) {
  try {
    const summary = await expenseService.calculateSummary();

    res.status(200).json({
      success: true,
      data: summary
    });
  } catch (error) {
    next(error);
  }
}

module.exports = getSummary;
