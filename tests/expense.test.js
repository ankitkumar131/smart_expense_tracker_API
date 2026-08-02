const request = require('supertest');
const fs = require('fs').promises;
const path = require('path');
const app = require('../src/app');

const DATA_FILE_PATH = path.join(__dirname, '../data/expenses.json');

describe('Smart Expense Tracker API Integration Tests', () => {
  let initialBackup = null;

  beforeAll(async () => {
    try {
      initialBackup = await fs.readFile(DATA_FILE_PATH, 'utf-8');
    } catch {
      initialBackup = JSON.stringify([]);
    }
  });

  afterAll(async () => {
    if (initialBackup !== null) {
      await fs.writeFile(DATA_FILE_PATH, initialBackup, 'utf-8');
    }
  });

  describe('GET /health', () => {
    it('should return UP status and memory metrics', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('UP');
      expect(response.body).toHaveProperty('memoryUsageMB');
    });
  });

  describe('GET /api/expenses', () => {
    it('should return a list of expenses', async () => {
      const response = await request(app).get('/api/expenses');
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should filter expenses by category', async () => {
      const response = await request(app).get('/api/expenses?category=Food');
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.every(e => e.category.toLowerCase() === 'food')).toBe(true);
    });

    it('should handle pagination params', async () => {
      const response = await request(app).get('/api/expenses?page=1&limit=2');
      expect(response.status).toBe(200);
      expect(response.body.pagination).toBeDefined();
      expect(response.body.pagination.limit).toBe(2);
      expect(response.body.data.length).toBeLessThanOrEqual(2);
    });
  });

  describe('POST /api/expenses (JSON & Form Data support)', () => {
    it('should add a new valid expense via JSON body', async () => {
      const newExpense = {
        title: 'Dinner at Restaurant',
        amount: 42.50,
        category: 'Food',
        date: '2026-07-29'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(newExpense);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe('Dinner at Restaurant');
      expect(response.body.data.amount).toBe(42.50);
    });

    it('should add a new valid expense via x-www-form-urlencoded form data', async () => {
      const response = await request(app)
        .post('/api/expenses')
        .set('Content-Type', 'application/x-www-form-urlencoded')
        .send('title=Taxi+Ride&amount=25.75&category=Transport&date=2026-07-30');

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe('Taxi Ride');
      expect(response.body.data.amount).toBe(25.75);
    });

    it('should return 400 validation error if required fields are missing', async () => {
      const invalidExpense = {
        title: '',
        amount: -10,
        category: ''
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(invalidExpense);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.errors).toBeDefined();
    });
  });

  describe('GET /api/expenses/summary', () => {
    it('should calculate overall total and per-category breakdown', async () => {
      const response = await request(app).get('/api/expenses/summary');
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('totalAmount');
      expect(typeof response.body.data.totalAmount).toBe('number');
      expect(response.body.data).toHaveProperty('byCategory');
    });
  });

  describe('GET /api/expenses/search', () => {
    it('should return expenses matching search query keyword', async () => {
      const response = await request(app).get('/api/expenses/search?q=Bus');
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should return 400 if search query parameter q is missing', async () => {
      const response = await request(app).get('/api/expenses/search');
      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/expenses/:id & DELETE /api/expenses/:id', () => {
    let createdId;

    beforeEach(async () => {
      const res = await request(app).post('/api/expenses').send({
        title: 'Temp Expense to Delete',
        amount: 15.00,
        category: 'Test',
        date: '2026-08-01'
      });
      createdId = res.body.data.id;
    });

    it('should fetch an expense by ID', async () => {
      const response = await request(app).get(`/api/expenses/${createdId}`);
      expect(response.status).toBe(200);
      expect(response.body.data.id).toBe(createdId);
    });

    it('should delete an expense by ID', async () => {
      const delResponse = await request(app).delete(`/api/expenses/${createdId}`);
      expect(delResponse.status).toBe(200);
      expect(delResponse.body.success).toBe(true);

      const getResponse = await request(app).get(`/api/expenses/${createdId}`);
      expect(getResponse.status).toBe(404);
    });

    it('should return 404 when deleting non-existent expense', async () => {
      const response = await request(app).delete('/api/expenses/non-existent-id-999');
      expect(response.status).toBe(404);
    });
  });
});
