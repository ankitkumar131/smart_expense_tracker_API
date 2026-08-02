# Smart Expense Tracker API

A clean, modular RESTful API built with **Node.js** and **Express** for managing personal expenses. Architected following clean code principles with single-responsibility controller functions per endpoint, robust input validation, local JSON file persistence, comprehensive Jest unit/integration tests, interactive Swagger OpenAPI documentation, and Postman form-data support.

---

## 📖 Table of Contents

- [🚀 Key Features](#-key-features)
- [📑 How to Open & Use Swagger OpenAPI Documentation](#-how-to-open--use-swagger-openapi-documentation)
- [🛠️ Repository & File Structure](#️-repository--file-structure)
- [💻 Quickstart: Installation & Server Startup](#-quickstart-installation--server-startup)
- [🧪 Running Automated Tests](#-running-automated-tests)
- [📮 Testing with Postman (Form-Data & JSON)](#-testing-with-postman-form-data--json)
- [🌐 Complete Endpoints Reference (Full Local URLs)](#-complete-endpoints-reference-full-local-urls)
- [🤖 AI vs. Human Contribution Breakdown](#-ai-vs-human-contribution-breakdown)

---

## 🚀 Key Features

- ➕ **Add Expense**: Create expenses with title, amount, category, and date (`POST /api/expenses`). Supports both **JSON** and **Form Data (`x-www-form-urlencoded` / `form-data`)**.
- 📋 **View All Expenses**: Retrieve expenses with category filtering (`GET /api/expenses?category=Food`).
- ⏱️ **Pagination & Sorting**: Paginate (`?page=1&limit=5`) and sort by date, title, or amount (`?sortBy=amount&order=desc`).
- 📅 **Date Range Querying**: Filter expenses between dates (`?startDate=2026-07-01&endDate=2026-07-31`).
- 📊 **Calculate Expense Summary**: Compute total expenditure overall and per-category totals (`GET /api/expenses/summary`).
- 🔍 **Search Expenses (Bonus)**: Search expenses matching keywords in title or category (`GET /api/expenses/search?q=...`).
- ❌ **Delete Expense**: Delete expense entries by ID (`DELETE /api/expenses/:id`).
- 📑 **Interactive Swagger Docs (Bonus)**: Interactive OpenAPI 3.0 UI at `/api-docs`.
- 💓 **Health Check Endpoint**: Server status, uptime, and memory consumption metrics (`GET /health`).
- 🛡️ **Security Headers & Logging**: Terminal request logger (`requestLogger.js`) and security headers (`X-Content-Type-Options`, `X-Frame-Options`).

---

## 📑 How to Open & Use Swagger OpenAPI Documentation

The API includes built-in interactive **Swagger UI** for testing endpoints directly from your web browser without requiring external API clients.

### 🌐 Step-by-Step Instructions to Open Swagger:

1. **Start the API server**:
   ```bash
   npm start
   ```
2. **Open your web browser** (Chrome, Edge, Firefox, etc.).
3. **Navigate to the full local Swagger URL**:
   ```text
   http://localhost:3000/api-docs
   ```
4. **Using Swagger UI**:
   - Click on any endpoint (e.g., `POST /api/expenses` or `GET /api/expenses/summary`).
   - Click the **"Try it out"** button in the top right corner of the endpoint section.
   - Enter request parameters or sample JSON body.
   - Click **"Execute"** to view live status codes, response bodies, and response headers!

---

## 🛠️ Repository & File Structure

The project strictly follows a **Single-Responsibility Pattern**, separating every controller handler into its own file inside `src/controllers/`.

```text
diligent/
├── README.md                                   # Complete setup, Swagger, testing, & API reference guide
├── AI_NOTES.md                                  # Required 40% Human / 60% AI contribution report
├── API_ENDPOINT_DOC.md                          # Detailed Markdown specification for endpoints
├── API_TEST.md                                  # Step-by-step Postman testing reference
├── Smart_Expense_Tracker.postman_collection.json # 1-click importable Postman collection
├── package.json                                # Dependencies, scripts, and Jest config
├── data/
│   └── expenses.json                           # Local persistent JSON storage file
├── src/
│   ├── app.js                                  # Express application setup & middleware configuration
│   ├── server.js                               # HTTP server entry point (Port 3000)
│   ├── controllers/                            # Single-responsibility controller functions
│   │   ├── index.js                            # Barrel exporter for controllers
│   │   ├── getAllExpenses.js                   # Handles GET /api/expenses (filtering, pagination, sorting)
│   │   ├── getExpenseById.js                   # Handles GET /api/expenses/:id
│   │   ├── addExpense.js                       # Handles POST /api/expenses
│   │   ├── deleteExpense.js                    # Handles DELETE /api/expenses/:id
│   │   ├── getSummary.js                       # Handles GET /api/expenses/summary
│   │   └── searchExpenses.js                   # Handles GET /api/expenses/search
│   ├── docs/
│   │   └── swagger.json                        # OpenAPI 3.0 specification definition
│   ├── middleware/
│   │   ├── errorHandler.js                     # Centralized error handler
│   │   ├── requestLogger.js                    # Terminal request logger
│   │   └── validateExpense.js                  # Payload & form-data validation middleware
│   ├── routes/
│   │   └── expenseRoutes.js                    # Express router definition
│   ├── services/
│   │   └── expenseService.js                   # Core business logic & calculation engine
│   └── storage/
│       └── jsonStorage.js                      # Local JSON async read/write storage engine
└── tests/
    └── expense.test.js                         # Integration & unit test suite (13 passing tests)
```

---

## 💻 Quickstart: Installation & Server Startup

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### 1. Install Dependencies
Run the exact command below to install all production and development dependencies:

```bash
npm install
```

### 2. Start the Production Server
```bash
npm start
```

### 3. Start Development Server (Auto-reload on changes)
```bash
npm run dev
```

Once started, the API will output:
```text
🚀 Smart Expense Tracker API is running on http://localhost:3000
📑 OpenAPI / Swagger UI available at http://localhost:3000/api-docs
```

---

## 🧪 Running Automated Tests

To run the automated integration test suite powered by **Jest** and **Supertest**:

```bash
npm test
```

This executes 13 automated tests covering:
- Health metrics check (`GET /health`)
- Expenses listing, filtering, and pagination
- Adding expenses via **JSON** body
- Adding expenses via **Form-Data (`x-www-form-urlencoded`)**
- Input validation failure handling (`400 Bad Request`)
- Expense totals & category summary calculations
- Keyword searching (`GET /api/expenses/search`)
- Single expense retrieval & deletion (`200 OK` and `404 Not Found`)

---

## 📮 Testing with Postman (Form-Data & JSON)

### Option 1: Import Pre-configured Collection (Recommended)
1. Open Postman.
2. Click **Import** (top left).
3. Drag & drop [`Smart_Expense_Tracker.postman_collection.json`](./Smart_Expense_Tracker.postman_collection.json).
4. Run requests instantly!

### Option 2: Testing via Form-Data in Postman
To test creating an expense using Postman form controls:
1. Set Method to `POST` and URL to `http://localhost:3000/api/expenses`.
2. Navigate to the **Body** tab.
3. Select **`x-www-form-urlencoded`** or **`form-data`**.
4. Enter key-value pairs:
   - `title`: `Dinner with Client`
   - `amount`: `85.50`
   - `category`: `Food`
   - `date`: `2026-08-01`
5. Click **Send**!

For detailed Postman instructions for every endpoint, refer to [`API_TEST.md`](./API_TEST.md).

---

## 🌐 Complete Endpoints Reference (Full Local URLs)

| HTTP Method | Full Local URL | Description | Supported Input Types |
| :--- | :--- | :--- | :--- |
| `GET` | `http://localhost:3000/health` | Health status & memory usage | None |
| `GET` | `http://localhost:3000/api-docs` | Interactive Swagger UI | Browser UI |
| `POST` | `http://localhost:3000/api/expenses` | Add new expense | `JSON`, `x-www-form-urlencoded`, `form-data` |
| `GET` | `http://localhost:3000/api/expenses` | View all expenses | Optional query params: `category`, `page`, `limit`, `sortBy`, `order` |
| `GET` | `http://localhost:3000/api/expenses/summary` | Expense total & category breakdown | None |
| `GET` | `http://localhost:3000/api/expenses/search?q=grocery` | Search expenses | Query parameter `q` |
| `GET` | `http://localhost:3000/api/expenses/exp-101` | Get expense details by ID | Path parameter `id` |
| `DELETE` | `http://localhost:3000/api/expenses/exp-104` | Delete expense by ID | Path parameter `id` |

---

## 🤖 AI vs. Human Contribution Breakdown

Per the take-home submission requirements, [`AI_NOTES.md`](./AI_NOTES.md) details how AI was utilized:

- **Human Contribution (40%)**: Single-Responsibility Controller pattern refactoring, validation rules implementation, date parsing & float-rounding fixes, route precedence ordering, form-data parsing integration, security headers, and documentation writing.
- **AI Contribution (60%)**: Express service boilerplate generation, Swagger 3.0 specification drafting, Jest integration test generation, summary calculation helpers, and Postman collection configuration.
- **Rejected Suggestions**: Database ORMs (Prisma/MongoDB) were rejected to keep data persistence aligned with local JSON file specifications.

For the full reflection report, see [`AI_NOTES.md`](./AI_NOTES.md).
