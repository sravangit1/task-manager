import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../axios';
import './Dashboard.css';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '', status: 'Pending', dueDate: '' });
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  useEffect(() => {
    ;
    fetchTasks();
  }, []);
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error('Error fetching tasks');
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/tasks/${editingId}`, formData);
        toast.success('Task updated successfully');
        setEditingId(null);
      } else {
        await API.post('/tasks', formData);
        toast.success('Task added successfully');
      }
      setFormData({ title: '', description: '', status: 'Pending', dueDate: '' });
      fetchTasks();
    } catch (err) {
      console.error('Error saving task', err);
      toast.error(err.response?.data?.message || 'Error saving task');
    }
  };

  const handleEditInit = (task) => {
    setEditingId(task._id);
    setFormData({
      title: task.title,
      description: task.description || '',
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.substring(0, 10) : ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this task?')) {
      try {
        await API.delete(`/tasks/${id}`);
        toast.success('Task deleted successfully');
        fetchTasks();
      } catch (err) {
        console.error('Error deleting task', err);
        toast.error(err.response?.data?.message || 'Error deleting task');
      }
    }
  };



  const filteredTasks = tasks.filter(t => filter === 'All' ? true : t.status === filter);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Welcome, {user?.name}!</h2>
      </header>

      <hr />

      <form onSubmit={handleFormSubmit}
        className="task-form">
        <h3>
          {editingId ? 'Edit Task' : 'Create Task'}
        </h3>
        <input
          className="inputt"
          type="text"
          placeholder="Title"
          value={formData.title}
          onChange={e => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <textarea
          className="textarea"
          placeholder="Description"
          value={formData.description}
          onChange={e => setFormData({ ...formData, description: e.target.value })}
        />
        <div
          className="form-row">
          <select
            className="select"
            value={formData.status}
            onChange={e => setFormData({ ...formData, status: e.target.value })}
          >
            <option
              value="Pending"
            >Pending</option>
            <option
              value="In Progress"
            >In Progress</option>
            <option
              value="Completed"
            >Completed</option>
          </select>
          <input
            className="inputt"
            type="date"
            value={formData.dueDate}
            onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
          />
        </div>
        <div
          className="form-actions">
          <button
            type="submit"
            className="btn primary"
          >
            {editingId ? 'Update Task' : 'Save Task'}
          </button>
          {editingId && <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setFormData({ title: '', description: '', status: 'Pending', dueDate: '' });
            }}
            className="btn secondary"
          >
            Cancel
          </button>}
        </div>
      </form>

      <div
        className="filters">
        <label>
          Filter by Status:
        </label>
        {['All', 'Pending', 'In Progress', 'Completed'].map(statusType => (
          <button
            key={statusType}
            onClick={() => setFilter(statusType)

            }
            className={"filter-button " + (filter === statusType ? 'active' : '')}>
            {statusType}
          </button>
        ))}
      </div>

      <div className='task-display'>
        {filteredTasks.length === 0 ? <p>No tasks found.</p> : filteredTasks.map(task => (
          <div
            key={task._id}
            className="task-card">
            <div>
              <h4
                className="task-title"
              >
                {task.title}</h4>
              <p
                className="task-desc"
              >
                {task.description}
              </p>
              <small>
                Status: <strong>{task.status}</strong> | Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'N/A'}
              </small>
            </div>
            <div>
              <button
                onClick={() => handleEditInit(task)}
                className="btn-edit"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(task._id)}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Dashboard