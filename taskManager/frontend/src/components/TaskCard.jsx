import React from 'react';

const TaskCard = ({ task, onToggleComplete, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (dueDate) => {
    if (!dueDate || task.is_completed) return false;
    const today = new Date();
    const due = new Date(dueDate);
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);
    return due < today;
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'High':
        return 'priority-high';
      case 'Medium':
        return 'priority-medium';
      case 'Low':
        return 'priority-low';
      default:
        return 'priority-medium';
    }
  };

  const getTaskCardClass = (priority) => {
    const baseClass = 'task-card';
    const priorityClass = `task-priority-${priority.toLowerCase()}`;
    const completedClass = task.is_completed ? 'task-completed' : '';
    
    return `${baseClass} ${priorityClass} ${completedClass}`.trim();
  };

  return (
    <div className={getTaskCardClass(task.priority)}>
      <div className="task-card-header">
        <div style={{ flex: 1 }}>
          <h3 className="task-title">{task.title}</h3>
          <span className={`task-priority-badge ${getPriorityClass(task.priority)}`}>
            {task.priority}
          </span>
        </div>
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.is_completed}
          onChange={(e) => onToggleComplete(task.id, e.target.checked)}
        />
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {task.due_date && (
        <div 
          className="task-due-date"
          style={{
            color: isOverdue(task.due_date) ? '#dc3545' : '#999',
            fontWeight: isOverdue(task.due_date) ? 'bold' : 'normal'
          }}
        >
          Due: {formatDate(task.due_date)}
          {isOverdue(task.due_date) && !task.is_completed && ' (Overdue)'}
        </div>
      )}

      <div className="task-actions">
        <button
          className="task-edit-btn"
          onClick={() => onEdit(task)}
          disabled={task.is_completed}
        >
          Edit
        </button>
        <button
          className="task-delete-btn"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
