const { v4: uuidv4 } = require('uuid');
const { readExpenses, writeExpenses } = require('../storage/jsonStorage');

class ExpenseService {
  async getAllExpenses(filters = {}) {
    let expenses = await readExpenses();

    if (filters.category) {
      const catLower = filters.category.trim().toLowerCase();
      expenses = expenses.filter(exp => exp.category.toLowerCase() === catLower);
    }

    if (filters.search) {
      const qLower = filters.search.trim().toLowerCase();
      expenses = expenses.filter(exp => 
        exp.title.toLowerCase().includes(qLower) || 
        exp.category.toLowerCase().includes(qLower)
      );
    }

    if (filters.startDate) {
      const start = new Date(filters.startDate).getTime();
      if (!isNaN(start)) {
        expenses = expenses.filter(exp => new Date(exp.date).getTime() >= start);
      }
    }

    if (filters.endDate) {
      const end = new Date(filters.endDate).getTime();
      if (!isNaN(end)) {
        expenses = expenses.filter(exp => new Date(exp.date).getTime() <= end);
      }
    }

    if (filters.sortBy) {
      const field = filters.sortBy;
      const isDesc = (filters.order || '').toLowerCase() === 'desc';

      expenses.sort((a, b) => {
        let valA = a[field];
        let valB = b[field];

        if (field === 'date') {
          valA = new Date(valA).getTime();
          valB = new Date(valB).getTime();
        } else if (typeof valA === 'string') {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }

        if (valA < valB) return isDesc ? 1 : -1;
        if (valA > valB) return isDesc ? -1 : 1;
        return 0;
      });
    }

    const totalItems = expenses.length;
    let paginatedExpenses = expenses;
    let paginationMeta = null;

    if (filters.page || filters.limit) {
      const page = parseInt(filters.page, 10) || 1;
      const limit = parseInt(filters.limit, 10) || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = page * limit;

      paginatedExpenses = expenses.slice(startIndex, endIndex);
      paginationMeta = {
        totalItems,
        totalPages: Math.ceil(totalItems / limit),
        currentPage: page,
        limit
      };
    }

    return {
      data: paginatedExpenses,
      pagination: paginationMeta
    };
  }

  async getExpenseById(id) {
    const expenses = await readExpenses();
    return expenses.find(exp => exp.id === id) || null;
  }

  async createExpense(data) {
    const expenses = await readExpenses();

    const newExpense = {
      id: data.id || uuidv4(),
      title: data.title.trim(),
      amount: Math.round(data.amount * 100) / 100,
      category: data.category.trim(),
      date: new Date(data.date).toISOString().split('T')[0]
    };

    expenses.push(newExpense);
    await writeExpenses(expenses);
    return newExpense;
  }

  async deleteExpense(id) {
    const expenses = await readExpenses();
    const index = expenses.findIndex(exp => exp.id === id);

    if (index === -1) {
      return false;
    }

    const deletedExpense = expenses.splice(index, 1)[0];
    await writeExpenses(expenses);
    return deletedExpense;
  }

  async calculateSummary() {
    const expenses = await readExpenses();

    let overallTotal = 0;
    const byCategory = {};

    expenses.forEach(exp => {
      overallTotal += exp.amount;

      const category = exp.category;
      if (!byCategory[category]) {
        byCategory[category] = 0;
      }
      byCategory[category] += exp.amount;
    });

    overallTotal = Math.round(overallTotal * 100) / 100;
    Object.keys(byCategory).forEach(cat => {
      byCategory[cat] = Math.round(byCategory[cat] * 100) / 100;
    });

    return {
      totalAmount: overallTotal,
      totalCount: expenses.length,
      byCategory
    };
  }
}

module.exports = new ExpenseService();
