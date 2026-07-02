import { useState, useEffect, useCallback } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import * as api from './api/taskApi';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [serverErrors, setServerErrors] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    sortBy: 'createdAt',
    order: 'desc',
  });

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.fetchTasks(filters);
      setTasks(data);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Could not reach the server. Is the backend running?'
      );
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Re-fetch whenever filters change (debounced slightly for the search box)
  useEffect(() => {
    const timeout = setTimeout(loadTasks, 300);
    return () => clearTimeout(timeout);
  }, [loadTasks]);

  const handleCreateOrUpdate = async (taskData) => {
    setServerErrors([]);
    try {
      if (editingTask) {
        const updated = await api.updateTask(editingTask._id, taskData);
        setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
        setEditingTask(null);
      } else {
        const created = await api.createTask(taskData);
        // Only prepend if it matches current filters; simplest correct approach is a refetch
        setTasks((prev) => [created, ...prev]);
      }
    } catch (err) {
      if (err.response?.data?.errors) {
        setServerErrors(err.response.data.errors);
      } else {
        setError(err.response?.data?.message || 'Something went wrong saving the task.');
      }
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task? This cannot be undone.')) return;
    const prevTasks = tasks;
    setTasks((prev) => prev.filter((t) => t._id !== id)); // optimistic update
    try {
      await api.deleteTask(id);
    } catch (err) {
      setTasks(prevTasks); // roll back on failure
      setError(err.response?.data?.message || 'Could not delete task.');
    }
  };

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      const updated = await api.updateTask(task._id, { ...task, status: newStatus });
      setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update task status.');
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setServerErrors([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setServerErrors([]);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Task Tracker</h1>
        <p>Stay on top of what needs to get done.</p>
      </header>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
          <button className="alert-close" onClick={() => setError('')}>
            &times;
          </button>
        </div>
      )}

      <TaskForm
        onSubmit={handleCreateOrUpdate}
        editingTask={editingTask}
        onCancelEdit={handleCancelEdit}
        serverErrors={serverErrors}
      />

      <FilterBar filters={filters} onChange={setFilters} />

      <TaskList
        tasks={tasks}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
}

export default App;
