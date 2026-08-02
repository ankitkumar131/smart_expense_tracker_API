const expenseService = require('../services/expenseService');

async function searchExpenses(req, res, next) {
  try {
    const query = req.query.q || req.query.search || '';

    if (!query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Query parameter 'q' is required for search (e.g. ?q=grocery)"
      });
    }

    const result = await expenseService.getAllExpenses({ search: query });

    res.status(200).json({
      success: true,
      query,
      count: result.data.length,
      data: result.data
    });
  } catch (error) {
    next(error);
  }
}

module.exports = searchExpenses;
