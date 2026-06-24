const { allQuery, getQuery, runQuery, ObjectId } = require('../models/todoModel');

function parseId(id) {
  if (!id) {
    return null;
  }

  try {
    return new ObjectId(id);
  } catch (error) {
    return id;
  }
}

exports.healthCheck = (_req, res) => {
  res.json({ status: 'ok' });
};

exports.listTodos = async (_req, res) => {
  try {
    const todos = await allQuery();
    res.json(todos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};

exports.getTodo = async (req, res) => {
  const todoId = parseId(req.params.id);

  try {
    const todo = await getQuery({ _id: todoId });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch todo' });
  }
};

exports.createTodo = async (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'A title is required' });
  }

  try {
    const result = await runQuery('insert', [{
      title: title.trim(),
      completed: false,
      createdAt: new Date(),
    }]);

    const createdTodo = await getQuery({ _id: parseId(result.id) });
    res.status(201).json(createdTodo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create todo' });
  }
};

exports.updateTodo = async (req, res) => {
  const { title, completed } = req.body;
  const todoId = parseId(req.params.id);

  try {
    const existingTodo = await getQuery({ _id: todoId });

    if (!existingTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    const nextTitle = title ?? existingTodo.title;
    const nextCompleted = completed ?? existingTodo.completed;

    await runQuery('update', [{
      filter: { _id: todoId },
      update: {
        $set: {
          title: nextTitle,
          completed: nextCompleted,
          updatedAt: new Date(),
        },
      },
    }]);

    const updatedTodo = await getQuery({ _id: todoId });
    res.json(updatedTodo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update todo' });
  }
};

exports.deleteTodo = async (req, res) => {
  const todoId = parseId(req.params.id);

  try {
    const existingTodo = await getQuery({ _id: todoId });

    if (!existingTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    await runQuery('delete', [{ _id: todoId }]);
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete todo' });
  }
};
