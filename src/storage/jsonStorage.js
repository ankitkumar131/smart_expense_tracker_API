const fs = require('fs').promises;
const path = require('path');

const DATA_FILE_PATH = path.join(__dirname, '../../data/expenses.json');

async function ensureDataFile() {
  try {
    const dir = path.dirname(DATA_FILE_PATH);
    await fs.mkdir(dir, { recursive: true });
    try {
      await fs.access(DATA_FILE_PATH);
    } catch {
      await fs.writeFile(DATA_FILE_PATH, JSON.stringify([], null, 2), 'utf-8');
    }
  } catch (error) {
    console.error('Error ensuring data file existence:', error);
  }
}

async function readExpenses() {
  await ensureDataFile();
  try {
    const data = await fs.readFile(DATA_FILE_PATH, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (error) {
    console.error('Error reading expenses from JSON file:', error);
    return [];
  }
}

async function writeExpenses(expenses) {
  await ensureDataFile();
  const tempPath = `${DATA_FILE_PATH}.tmp_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  try {
    await fs.writeFile(tempPath, JSON.stringify(expenses, null, 2), 'utf-8');
    await fs.rename(tempPath, DATA_FILE_PATH);
  } catch (error) {
    console.error('Error performing atomic write on expenses data:', error);
    try {
      await fs.unlink(tempPath);
    } catch {
    }
    throw new Error('Failed to persist expense data atomically');
  }
}

module.exports = {
  readExpenses,
  writeExpenses,
  DATA_FILE_PATH
};
