const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Smart Expense Tracker API is running on http://localhost:${PORT}`);
  console.log(`📑 OpenAPI / Swagger UI available at http://localhost:${PORT}/api-docs`);
});
