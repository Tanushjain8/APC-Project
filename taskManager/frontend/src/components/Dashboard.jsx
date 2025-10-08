import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import TaskList from './TaskList';
import TaskModal from './TaskModal';
import apiService from '../services/api';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    status: 'all', // all, pending, completed
    priority: 'all', // all, high, medium, low
    deadline: 'all' // all, overdue, due_today, due_this_week, due_later
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const tasksData = await apiService.getTasks();
      setTasks(tasksData);
    } catch (error) {
      setError('Failed to fetch tasks');
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await apiService.createTask(taskData);
      setTasks([newTask, ...tasks]);
      setShowModal(false);
    } catch (error) {
      setError('Failed to create task');
      console.error('Error creating task:', error);
    }
  };

  const handleUpdateTask = async (taskId, taskData) => {
    try {
      const updatedTask = await apiService.updateTask(taskId, taskData);
      setTasks(tasks.map(task => 
        task.id === updatedTask.id ? updatedTask : task
      ));
      setShowModal(false);
      setEditingTask(null);
    } catch (error) {
      setError('Failed to update task');
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await apiService.deleteTask(taskId);
        setTasks(tasks.filter(task => task.id !== taskId));
      } catch (error) {
        setError('Failed to delete task');
        console.error('Error deleting task:', error);
      }
    }
  };

  const handleToggleComplete = async (taskId, isCompleted) => {
    try {
      const updatedTask = await apiService.updateTask(taskId, { is_completed: isCompleted });
      setTasks(tasks.map(task => 
        task.id === updatedTask.id ? updatedTask : task
      ));
    } catch (error) {
      setError('Failed to update task');
      console.error('Error updating task:', error);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTask(null);
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone and will delete all your tasks.')) {
      try {
        await apiService.deleteAccount();
        logout();
      } catch (error) {
        setError('Failed to delete account');
        console.error('Error deleting account:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div>Loading your tasks...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <div className="header-content">
          <h1 className="header-title">Task Manager</h1>
          <div className="header-user">
            <div className="user-info">
              Welcome, <strong>{user.username}</strong>
            </div>
            <button 
              className="btn btn-secondary btn-small"
              onClick={logout}
            >
              Logout
            </button>
            <button 
              className="btn btn-danger btn-small"
              onClick={handleDeleteAccount}
            >
              Delete Account
            </button>
          </div>
        </div>
      </header>

      <div className="search-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search tasks by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button
              className="clear-search-btn"
              onClick={() => setSearchTerm('')}
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="filters-container">
        <div className="filter-group">
          <label className="filter-label">Status:</label>
          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className="filter-select"
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Priority:</label>
          <select
            value={filters.priority}
            onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
            className="filter-select"
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Deadline:</label>
          <select
            value={filters.deadline}
            onChange={(e) => setFilters(prev => ({ ...prev, deadline: e.target.value }))}
            className="filter-select"
          >
            <option value="all">All Deadlines</option>
            <option value="overdue">Overdue</option>
            <option value="due_today">Due Today</option>
            <option value="due_this_week">Due This Week</option>
            <option value="due_later">Due Later</option>
          </select>
        </div>

        <button
          className="clear-filters-btn"
          onClick={() => setFilters({ status: 'all', priority: 'all', deadline: 'all' })}
          title="Clear all filters"
        >
          Clear Filters
        </button>
      </div>

      {error && (
        <div className="error-message" style={{ marginBottom: '20px' }}>
          {error}
        </div>
      )}

      <TaskList
        tasks={tasks}
        searchTerm={searchTerm}
        filters={filters}
        onToggleComplete={handleToggleComplete}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
      />

      {showModal && (
        <TaskModal
          task={editingTask}
          onSave={editingTask ? handleUpdateTask : handleCreateTask}
          onClose={handleCloseModal}
        />
      )}

      <button
        className="add-task-btn"
        onClick={() => setShowModal(true)}
        title="Add new task"
      >
        +
      </button>
    </div>
  );
};

export default Dashboard;
