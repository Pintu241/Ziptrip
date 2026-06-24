const express = require('express');
const cors = require('cors');

const todoRoutes = require('./routes/todoRoutes');
const todoController = require('./controllers/todoController');
const { initDb, closeConnection } = require('./models/todoModel');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', todoController.healthCheck);
app.use('/api/todos', todoRoutes);

async function startServer() {
  try {
    await initDb();

    app.listen(port, () => {
      console.log(`Todo backend is running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

process.on('SIGINT', async () => {
  await closeConnection();
  process.exit(0);
});

startServer();
