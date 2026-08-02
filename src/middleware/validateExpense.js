function validateExpense(req, res, next) {
  let { title, amount, category, date } = req.body;

  if (typeof amount === 'string' && amount.trim() !== '') {
    const parsedAmount = parseFloat(amount);
    if (!isNaN(parsedAmount)) {
      req.body.amount = parsedAmount;
      amount = parsedAmount;
    }
  }

  const errors = [];

  if (!title || typeof title !== 'string' || title.trim() === '') {
    errors.push('title is required and must be a non-empty string');
  }

  if (amount === undefined || amount === null || typeof amount !== 'number' || isNaN(amount) || amount <= 0) {
    errors.push('amount is required and must be a positive number');
  }

  if (!category || typeof category !== 'string' || category.trim() === '') {
    errors.push('category is required and must be a non-empty string');
  }

  if (!date || isNaN(Date.parse(date))) {
    errors.push('date is required and must be a valid date format (e.g. YYYY-MM-DD)');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
}

module.exports = {
  validateExpense
};
