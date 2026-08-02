const expenseService = require('../services/expenseService');

async function getAllExpenses(req, res, next) {
  try {
    const { category, search, q, startDate, endDate, sortBy, order, page, limit } = req.query;
    const searchQuery = search || q;

    const result = await expenseService.getAllExpenses({
      category,
      search: searchQuery,
      startDate,
      endDate,
      sortBy,
      order,
      page,
      limit
    });

    res.status(200).json({
      success: true,
      pagination: result.pagination,
      count: result.data.length,
      data: result.data
    });
  } catch (error) {
    next(error);
  }
}

module.exports = getAllExpenses;
