# Smart Expense Tracker API — Postman Testing Guide (`API_TEST.md`)

This document provides step-by-step instructions for testing all endpoints in **Postman** (or any API client like Insomnia / Thunder Client). The API supports both **JSON (`raw`)** and **Form Data (`x-www-form-urlencoded` / `form-data`)**.

---

## ⚡ Quick Test Summary Table

| Action | HTTP Method | Full Local URL | Supported Body Types |
| :--- | :--- | :--- | :--- |
| **Health Check** | `GET` | `http://localhost:3000/health` | None |
| **View All Expenses** | `GET` | `http://localhost:3000/api/expenses` | None |
| **Filter by Category** | `GET` | `http://localhost:3000/api/expenses?category=Food` | None |
| **Paginate & Sort** | `GET` | `http://localhost:3000/api/expenses?page=1&limit=3&sortBy=amount&order=desc` | None |
| **Calculate Summary** | `GET` | `http://localhost:3000/api/expenses/summary` | None |
| **Search Expenses** | `GET` | `http://localhost:3000/api/expenses/search?q=grocery` | None |
| **Get Expense by ID** | `GET` | `http://localhost:3000/api/expenses/exp-101` | None |
| **Add New Expense** | `POST` | `http://localhost:3000/api/expenses` | `JSON (raw)` OR `x-www-form-urlencoded` / `form-data` |
| **Delete Expense** | `DELETE` | `http://localhost:3000/api/expenses/exp-104` | None |

---

## 🧪 Detailed Endpoint Testing Steps

### 1. Health Check Endpoint
Verify that the API server is up and running.

- **Method**: `GET`
- **Full URL**: `http://localhost:3000/health`
- **Body**: None

#### Expected Response (`200 OK`)
```json
{
  "status": "UP",
  "uptimeSeconds": 45,
  "timestamp": "2026-08-01T11:58:12.345Z",
  "environment": "development",
  "memoryUsageMB": 24.15
}
```

---

### 2. Add New Expense (Using Form Data in Postman)
Creates a new expense using **`x-www-form-urlencoded`** or **`form-data`** for easier manual entry.

- **Method**: `POST`
- **Full URL**: `http://localhost:3000/api/expenses`
- **Postman Setup**:
  1. Go to the **Body** tab.
  2. Select **`x-www-form-urlencoded`** (or **`form-data`**).
  3. Enter Key-Value pairs:

| Key | Value |
| :--- | :--- |
| `title` | `Dinner with Client` |
| `amount` | `85.50` |
| `category` | `Food` |
| `date` | `2026-08-01` |

#### Alternative (JSON `raw`)
Select **`raw`** -> **`JSON`**:
```json
{
  "title": "Dinner with Client",
  "amount": 85.50,
  "category": "Food",
  "date": "2026-08-01"
}
```

#### Expected Response (`201 Created`)
```json
{
  "success": true,
  "message": "Expense created successfully",
  "data": {
    "id": "e4b2a8d1-7c93-4f12-8e01-9a2b3c4d5e6f",
    "title": "Dinner with Client",
    "amount": 85.5,
    "category": "Food",
    "date": "2026-08-01"
  }
}
```

---

### 3. View All Expenses
Retrieves all stored expense items.

- **Method**: `GET`
- **Full URL**: `http://localhost:3000/api/expenses`
- **Body**: None

#### Expected Response (`200 OK`)
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": "exp-101",
      "title": "Grocery Shopping",
      "amount": 125.5,
      "category": "Food",
      "date": "2026-07-15"
    },
    {
      "id": "exp-102",
      "title": "Electric Bill",
      "amount": 75,
      "category": "Utilities",
      "date": "2026-07-18"
    }
  ]
}
```

---

### 4. Filter Expenses by Category
Filters expenses for a specific category.

- **Method**: `GET`
- **Full URL**: `http://localhost:3000/api/expenses?category=Food`
- **Body**: None

#### Expected Response (`200 OK`)
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "exp-101",
      "title": "Grocery Shopping",
      "amount": 125.5,
      "category": "Food",
      "date": "2026-07-15"
    },
    {
      "id": "exp-105",
      "title": "Weekly Organic Produce",
      "amount": 64.25,
      "category": "Food",
      "date": "2026-07-28"
    }
  ]
}
```

---

### 5. Paginate and Sort Expenses
Retrieves a paginated list of expenses sorted by amount or date.

- **Method**: `GET`
- **Full URL**: `http://localhost:3000/api/expenses?page=1&limit=2&sortBy=amount&order=desc`
- **Body**: None

#### Expected Response (`200 OK`)
```json
{
  "success": true,
  "pagination": {
    "totalItems": 5,
    "totalPages": 3,
    "currentPage": 1,
    "limit": 2
  },
  "count": 2,
  "data": [
    {
      "id": "exp-101",
      "title": "Grocery Shopping",
      "amount": 125.5,
      "category": "Food",
      "date": "2026-07-15"
    },
    {
      "id": "exp-102",
      "title": "Electric Bill",
      "amount": 75,
      "category": "Utilities",
      "date": "2026-07-18"
    }
  ]
}
```

---

### 6. Calculate Expense Summary
Computes overall expenditure and a per-category total breakdown.

- **Method**: `GET`
- **Full URL**: `http://localhost:3000/api/expenses/summary`
- **Body**: None

#### Expected Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "totalAmount": 339.75,
    "totalCount": 5,
    "byCategory": {
      "Food": 189.75,
      "Utilities": 75,
      "Transport": 45,
      "Entertainment": 30
    }
  }
}
```

---

### 7. Search Expenses by Keyword
Searches for matching keywords in titles or categories.

- **Method**: `GET`
- **Full URL**: `http://localhost:3000/api/expenses/search?q=bus`
- **Body**: None

#### Expected Response (`200 OK`)
```json
{
  "success": true,
  "query": "bus",
  "count": 1,
  "data": [
    {
      "id": "exp-103",
      "title": "Monthly Bus Pass",
      "amount": 45,
      "category": "Transport",
      "date": "2026-07-20"
    }
  ]
}
```

---

### 8. Get Expense by ID
Retrieves details for a specific expense.

- **Method**: `GET`
- **Full URL**: `http://localhost:3000/api/expenses/exp-101`
- **Body**: None

#### Expected Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "id": "exp-101",
    "title": "Grocery Shopping",
    "amount": 125.5,
    "category": "Food",
    "date": "2026-07-15"
  }
}
```

---

### 9. Delete Expense by ID
Deletes an expense item by ID.

- **Method**: `DELETE`
- **Full URL**: `http://localhost:3000/api/expenses/exp-104`
- **Body**: None

#### Expected Response (`200 OK`)
```json
{
  "success": true,
  "message": "Expense deleted successfully",
  "data": {
    "id": "exp-104",
    "title": "Movie Tickets",
    "amount": 30,
    "category": "Entertainment",
    "date": "2026-07-25"
  }
}
```

---

## 📮 Postman Collection File
You can also import the pre-configured collection file [`Smart_Expense_Tracker.postman_collection.json`](./Smart_Expense_Tracker.postman_collection.json) directly into Postman:

1. Open Postman.
2. Click **Import** (top left).
3. Drag & drop `Smart_Expense_Tracker.postman_collection.json`.
4. Run requests instantly!
