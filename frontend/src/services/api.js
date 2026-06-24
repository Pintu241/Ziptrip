const API_BASE_URL = '/api/todos';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || 'Request failed');
  }

  return data;
}

export const getTodos = () => request('/');
export const getTodo = (id) => request(`/${id}`);
export const createTodo = (title) => request('/', {
  method: 'POST',
  body: JSON.stringify({ title }),
});
export const updateTodo = (id, updates) => request(`/${id}`, {
  method: 'PUT',
  body: JSON.stringify(updates),
});
export const deleteTodo = (id) => request(`/${id}`, {
  method: 'DELETE',
});
