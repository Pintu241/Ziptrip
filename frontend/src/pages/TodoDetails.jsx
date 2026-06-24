import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getTodo, updateTodo } from '../services/api';

function TodoDetails() {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadTodo() {
      try {
        setLoading(true);
        const data = await getTodo(id);
        setTodo(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTodo();
  }, [id]);

  const handleToggle = async () => {
    if (!todo) {
      return;
    }

    try {
      const updated = await updateTodo(todo._id, { completed: !todo.completed });
      setTodo(updated);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <div className="card detail-card">
        <Link to="/" className="btn btn-secondary" style={{ alignSelf: 'flex-start' }}>
          ← Back to list
        </Link>

        {loading && <p className="empty-state">Loading task...</p>}
        {error && <p className="empty-state" style={{ color: '#b91c1c' }}>{error}</p>}

        {todo && (
          <>
            <div>
              <span className={`status-pill ${todo.completed ? 'done' : ''}`}>
                {todo.completed ? 'Completed' : 'Pending'}
              </span>
              <h1 className="detail-title">{todo.title}</h1>
              <p className="detail-meta">
                Keep this task in view and mark it when you finish.
              </p>
            </div>

            <button onClick={handleToggle} className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              {todo.completed ? 'Mark as pending' : 'Mark as completed'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TodoDetails;
