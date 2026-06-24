import { Link } from 'react-router-dom';

function TodoCard({ todo, onToggle, onDelete }) {
  return (
    <article className="todo-row">
      <div className="todo-main">
        <Link to={`/todos/${todo._id}`} className="todo-title">
          {todo.title}
        </Link>
        <div className="todo-meta">
          <span className={`status-pill ${todo.completed ? 'done' : ''}`}>
            {todo.completed ? 'Completed' : 'Pending'}
          </span>
        </div>
      </div>

      <div className="todo-actions">
        <Link to={`/todos/${todo._id}`} className="btn btn-secondary">
          View details
        </Link>
        <button onClick={() => onToggle(todo)} className="btn btn-secondary">
          {todo.completed ? 'Undo' : 'Complete'}
        </button>
        <button onClick={() => onDelete(todo._id)} className="btn btn-danger">
          Delete
        </button>
      </div>
    </article>
  );
}

export default TodoCard;
