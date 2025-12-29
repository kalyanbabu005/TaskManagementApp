import React from 'react';
import { Link } from 'react-router-dom';
import './TaskCard.css';

const TaskCard = ({ task, onTaskDeleted }) => {
  const taskId = task.id || task._id;
  
  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return '#4CAF50';
      case 'In Progress': return '#FF9800';
      case 'Pending': return '#f44336';
      default: return '#999';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Completed': return 'fa-check-circle';
      case 'In Progress': return 'fa-spinner';
      case 'Pending': return 'fa-clock';
      default: return 'fa-circle';
    }
  };

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <span className="task-status" style={{ backgroundColor: getStatusColor(task.status) }}>
          <i className={`fas ${getStatusIcon(task.status)}`}></i>
          {task.status}
        </span>
      </div>
      
      <p className="task-description">{task.description || 'No description'}</p>
      
      <div className="task-footer">
        <small className="task-date">
          <i className="fas fa-calendar-alt"></i>
          {new Date(task.createdAt).toLocaleDateString()}
        </small>
      </div>

      <div className="task-actions">
        <Link className="btn-action view" to={`/view/${taskId}`}>
          <i className="fas fa-eye"></i> View
        </Link>
        <Link className="btn-action edit" to={`/edit/${taskId}`}>
          <i className="fas fa-edit"></i> Edit
        </Link>
      </div>
    </div>
  );
};

export default TaskCard;