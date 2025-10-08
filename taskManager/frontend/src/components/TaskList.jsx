import React from 'react';
import TaskCard from './TaskCard';

const TaskList = ({ tasks, searchTerm, filters, onToggleComplete, onEditTask, onDeleteTask }) => {
  // Helper function to check if task is overdue
  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    const today = new Date();
    const due = new Date(dueDate);
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);
    return due < today;
  };

  // Helper function to check if task is due today
  const isDueToday = (dueDate) => {
    if (!dueDate) return false;
    const today = new Date();
    const due = new Date(dueDate);
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);
    return due.getTime() === today.getTime();
  };

  // Helper function to check if task is due this week
  const isDueThisWeek = (dueDate) => {
    if (!dueDate) return false;
    const today = new Date();
    const due = new Date(dueDate);
    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + (7 - today.getDay()));
    endOfWeek.setHours(23, 59, 59, 999);
    
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);
    
    return due >= today && due <= endOfWeek;
  };

  // Filter tasks based on search term and filters
  const filteredTasks = tasks.filter(task => {
    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = (
        task.title.toLowerCase().includes(searchLower) ||
        (task.description && task.description.toLowerCase().includes(searchLower))
      );
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status !== 'all') {
      if (filters.status === 'pending' && task.is_completed) return false;
      if (filters.status === 'completed' && !task.is_completed) return false;
    }

    // Priority filter
    if (filters.priority !== 'all') {
      if (task.priority.toLowerCase() !== filters.priority.toLowerCase()) return false;
    }

    // Deadline filter
    if (filters.deadline !== 'all') {
      if (!task.due_date) return false;
      
      switch (filters.deadline) {
        case 'overdue':
          if (!isOverdue(task.due_date)) return false;
          break;
        case 'due_today':
          if (!isDueToday(task.due_date)) return false;
          break;
        case 'due_this_week':
          if (!isDueThisWeek(task.due_date)) return false;
          break;
        case 'due_later':
          if (isOverdue(task.due_date) || isDueThisWeek(task.due_date)) return false;
          break;
        default:
          break;
      }
    }

    return true;
  });

  if (tasks.length === 0) {
    return (
      <div className="no-tasks">
        <h3>No tasks yet</h3>
        <p>Click the + button to add your first task!</p>
      </div>
    );
  }

  if (filteredTasks.length === 0 && (searchTerm || filters.status !== 'all' || filters.priority !== 'all' || filters.deadline !== 'all')) {
    const hasFilters = filters.status !== 'all' || filters.priority !== 'all' || filters.deadline !== 'all';
    
    return (
      <div className="no-tasks">
        <h3>No tasks found</h3>
        <p>
          {searchTerm && hasFilters 
            ? `No tasks match your search "${searchTerm}" and current filters`
            : searchTerm 
            ? `No tasks match your search "${searchTerm}"`
            : 'No tasks match your current filters'
          }
        </p>
      </div>
    );
  }

  // Separate completed and pending tasks from filtered results
  const pendingTasks = filteredTasks.filter(task => !task.is_completed);
  const completedTasks = filteredTasks.filter(task => task.is_completed);

  return (
    <div>
      {pendingTasks.length > 0 && (
        <div>
          <h2 style={{ marginBottom: '20px', color: '#333' }}>
            Pending Tasks ({pendingTasks.length})
          </h2>
          <div className="task-grid">
            {pendingTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))}
          </div>
        </div>
      )}

      {completedTasks.length > 0 && (
        <div style={{ marginTop: '40px' }}>
          <h2 style={{ marginBottom: '20px', color: '#333' }}>
            Completed Tasks ({completedTasks.length})
          </h2>
          <div className="task-grid">
            {completedTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;
