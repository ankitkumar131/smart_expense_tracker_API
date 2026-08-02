# Smart Expense Tracker API — Documentation

Welcome to the **Smart Expense Tracker API** reference documentation. This RESTful API allows users to manage personal expenses, filter by category, search by keywords, calculate overall totals and category breakdowns, and delete entries.

---

## 📌 Base URL & Server Info

- **Base URL**: `http://localhost:3000/api/expenses`
- **Interactive Swagger Docs UI**: `http://localhost:3000/api-docs`
- **Format**: JSON (`Content-Type: application/json`)

---

## 🚀 Endpoints Summary

| Method | Endpoint | Description | Query Parameters |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/expenses` | Create a new expense | None |
| `GET` | `/api/expenses` | List all expenses (with optional category filter) | `category`, `search` |
| `GET` | `/api/expenses/summary` | Calculate overall total and category totals | None |
| `GET` | `/api/expenses/search` | Search expenses by title or category keyword | `q` (required) |
| `GET` | `/api/expenses/:id` | Retrieve single expense by ID | Path parameter: `id` |
| `DELETE` | `/api/expenses/:id` | Delete an expense by ID | Path parameter: `id` |

---

## 📖 Endpoint Details

### 1. Add Expense
Creates a new expense record.

- **Method**: `POST`
- **Endpoint**: `/api/expenses`
- **Headers**: `Content-Type: application/json`

#### Request Body
```json
{
  "id": "exp-201",         // Optional. UUID generated automatically if omitted
  "title": "Coffee & Snack",
  "amount": 12.50,
  "category": "Food",
  "date": "2026-08-01"     // Format: YYYY-MM-DD or ISO string
}
```

#### Responses
- **`201 Created`**: Expense created successfully.
```json
{
  "success": true,
  "message": "Expense created successfully",
  "data": {
    "id": "exp-201",
    "title": "Coffee & Snack",
    "amount": 12.5,
    "category": "Food",
    "date": "2026-08-01"
  }
}
```
- **`400 Bad Request`**: Validation error (missing or invalid fields).
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "amount is required and must be a positive number"
  ]
}
```

---

### 2. View All Expenses
Retrieves all recorded expenses. Supports filtering by category or query string.

- **Method**: `GET`
- **Endpoint**: `/api/expenses`
- **Query Parameters**:
  - `category` (optional, string): Filter by exact category (case-insensitive, e.g. `?category=Food`).
  - `search` (optional, string): Search query matching title or category.

#### Request Example
```http
GET /api/expenses?category=Food HTTP/1.1
Host: localhost:3000
```

#### Response (`200 OK`)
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

### 3. Expense Summary
Calculates total expense amount overall and provides a category breakdown.

- **Method**: `GET`
- **Endpoint**: `/api/expenses/summary`

#### Response (`200 OK`)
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

### 4. Search Expenses (Bonus Feature)
Searches expenses matching a specific keyword in `title` or `category`.

- **Method**: `GET`
- **Endpoint**: `/api/expenses/search`
- **Query Parameter**:
  - `q` (required, string): Search keyword (e.g. `?q=bus`)

#### Response (`200 OK`)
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

### 5. Get Expense by ID
Fetches details of a single expense by its unique identifier.

- **Method**: `GET`
- **Endpoint**: `/api/expenses/:id`

#### Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "id": "exp-102",
    "title": "Electric Bill",
    "amount": 75,
    "category": "Utilities",
    "date": "2026-07-18"
  }
}
```

#### Response (`404 Not Found`)
```json
{
  "success": false,
  "message": "Expense with ID 'invalid-id' not found"
}
```

---

### 6. Delete Expense
Deletes an expense entry by ID.

- **Method**: `DELETE`
- **Endpoint**: `/api/expenses/:id`

#### Response (`200 OK`)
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

#### Response (`404 Not Found`)
```json
{
  "success": false,
  "message": "Expense with ID 'exp-999' not found"
}
```

---

## 🛠 HTTP Status Codes Standard

| Code | Meaning | Description |
| :--- | :--- | :--- |
| `200` | OK | Request succeeded |
| `201` | Created | Resource successfully created |
| `400` | Bad Request | Validation error or missing required query parameter |
| `404` | Not Found | Expense or endpoint URL not found |
| `500` | Internal Server Error | Generic server failure |
