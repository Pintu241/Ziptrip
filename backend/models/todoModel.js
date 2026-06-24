const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'ziptrip';

function hasValidMongoUri(value) {
  return (
    typeof value === 'string' &&
    value.trim() !== '' &&
    !value.includes('<cluster-url>') &&
    !value.includes('<username>') &&
    !value.includes('<password>')
  );
}

let client;
let database;
let todosCollection;
let useMongo = hasValidMongoUri(uri);
let inMemoryTodos = [];
let nextInMemoryId = 1;

function serializeTodo(todo) {
  if (!todo) {
    return null;
  }

  return {
    ...todo,
    id: todo._id ? todo._id.toString() : todo.id,
  };
}

function seedInMemoryTodos() {
  if (inMemoryTodos.length > 0) {
    return;
  }

  inMemoryTodos = [
    { id: 'todo-1', title: 'Plan the trip', completed: false, createdAt: new Date() },
    { id: 'todo-2', title: 'Book the hotel', completed: true, createdAt: new Date() },
  ];

  nextInMemoryId = 3;
}

async function connectToMongo() {
  if (!useMongo) {
    return null;
  }

  if (database) {
    return database;
  }

  try {
    client = new MongoClient(uri);
    await client.connect();

    database = client.db(dbName);
    todosCollection = database.collection('todos');

    return database;
  } catch (error) {
    console.warn(`MongoDB connection unavailable, using fallback data: ${error.message}`);
    useMongo = false;
    return null;
  }
}

async function initDb() {
  const mongoDatabase = await connectToMongo();

  if (!mongoDatabase) {
    seedInMemoryTodos();
    return;
  }

  await todosCollection.createIndex({ title: 1 });

  const todoCount = await todosCollection.countDocuments();
  if (todoCount === 0) {
    await todosCollection.insertMany([
      { title: 'Plan the trip', completed: false, createdAt: new Date() },
      { title: 'Book the hotel', completed: true, createdAt: new Date() },
    ]);
  }
}

async function runQuery(action, params = []) {
  const mongoDatabase = await connectToMongo();

  if (!mongoDatabase) {
    if (action === 'insert') {
      const newTodo = {
        id: `todo-${nextInMemoryId}`,
        ...params[0],
        createdAt: new Date(),
      };

      nextInMemoryId += 1;
      inMemoryTodos = [newTodo, ...inMemoryTodos];

      return { id: newTodo.id, changes: 1 };
    }

    if (action === 'update') {
      const { filter, update } = params[0];
      const targetId = filter._id || filter.id;

      inMemoryTodos = inMemoryTodos.map((todo) => {
        if (todo.id !== targetId && todo._id !== targetId) {
          return todo;
        }

        return {
          ...todo,
          ...update.$set,
          updatedAt: new Date(),
        };
      });

      return { id: targetId, changes: 1 };
    }

    if (action === 'delete') {
      const targetId = params[0]._id || params[0].id;
      inMemoryTodos = inMemoryTodos.filter((todo) => todo.id !== targetId && todo._id !== targetId);

      return { id: targetId, changes: 1 };
    }

    throw new Error('Unsupported in-memory action');
  }

  if (action === 'insert') {
    const result = await todosCollection.insertOne(params[0]);
    return { id: result.insertedId.toString(), changes: 1 };
  }

  if (action === 'update') {
    const { filter, update } = params[0];
    const result = await todosCollection.updateOne(filter, update);
    return { id: filter._id?.toString() || null, changes: result.modifiedCount };
  }

  if (action === 'delete') {
    const result = await todosCollection.deleteOne(params[0]);
    return { id: params[0]._id?.toString() || null, changes: result.deletedCount };
  }

  throw new Error('Unsupported MongoDB action');
}

async function getQuery(filter) {
  const mongoDatabase = await connectToMongo();

  if (!mongoDatabase) {
    seedInMemoryTodos();
    const targetId = filter._id || filter.id;
    const todo = inMemoryTodos.find((item) => item.id === targetId || item._id === targetId);
    return serializeTodo(todo);
  }

  const todo = await todosCollection.findOne(filter);
  return serializeTodo(todo);
}

async function allQuery(query = {}) {
  const mongoDatabase = await connectToMongo();

  if (!mongoDatabase) {
    seedInMemoryTodos();
    return inMemoryTodos.map(serializeTodo);
  }

  const todos = await todosCollection.find(query).sort({ createdAt: -1 }).toArray();
  return todos.map(serializeTodo);
}

async function closeConnection() {
  if (client) {
    await client.close();
  }
}

module.exports = {
  initDb,
  runQuery,
  getQuery,
  allQuery,
  closeConnection,
  ObjectId,
};
