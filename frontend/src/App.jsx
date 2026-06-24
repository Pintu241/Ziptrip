import { Routes, Route, Navigate } from 'react-router-dom';
import TodoDetails from './pages/TodoDetails';
import TodoList from './pages/TodoList';

function App() {
  return (
    <Routes>
      <Route path="/" element={<TodoList />} />
      <Route path="/todos/:id" element={<TodoDetails />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
