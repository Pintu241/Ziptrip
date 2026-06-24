import { useEffect, useState } from 'react';
import TodoCard from '../components/TodoCard';
import TodoForm from '../components/TodoForm';
import { createTodo, deleteTodo, getTodos, updateTodo } from '../services/api';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTodos = async () => {
    try {
      setLoading(true);
      const data = await getTodos();
      setTodos(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleCreate = async (title) => {
    try {
      await createTodo(title);
      await loadTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = async (todo) => {
    try {
      await updateTodo(todo._id, { completed: !todo.completed });
      await loadTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      await loadTodos();
    } catch (err) {
      setError(err.message);
    }
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const pendingCount = todos.length - completedCount;
  const progress = todos.length ? Math.round((completedCount / todos.length) * 100) : 0;

  return (
    <div className="container">
      <div className="app-shell">
        <section className="hero-card">
          <div>
            <p className="hero-badge">✨ Focus planner</p>
            <h1 className="hero-title">Stay on top of your day</h1>
            <p className="hero-subtitle">
              Capture ideas, check off what matters, and keep your tasks feeling calm and organized.
            </p>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Total</span>
              <span className="stat-value">{todos.length}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Pending</span>
              <span className="stat-value">{pendingCount}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Done</span>
              <span className="stat-value">{completedCount}</span>
            </div>
          </div>
        </section>

        <section className="card">
          <TodoForm onSubmit={handleCreate} />

          {loading && <p className="empty-state">Loading your tasks...</p>}
          {error && <p className="empty-state" style={{ color: '#b91c1c' }}>{error}</p>}

          {!loading && todos.length === 0 && (
            <div className="empty-state">
              <strong>No tasks yet.</strong>
              <p>Add your first task to get started.</p>
            </div>
          )}

          {!loading && todos.length > 0 && (
            <div style={{ marginTop: '10px' }}>
              <p style={{ margin: '0 0 8px', color: '#64748b' }}>
                Progress: {progress}% complete
              </p>
              <div className="todo-list">
                {todos.map((todo) => (
                  <TodoCard key={todo._id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default TodoList;
