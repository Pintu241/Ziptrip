import { useState } from 'react';

function TodoForm({ onSubmit }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    onSubmit(trimmedTitle);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="form-row">
      <input
        className="input"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Add a new todo"
      />
      <button type="submit" className="btn btn-primary">
        Add task
      </button>
    </form>
  );
}

export default TodoForm;
