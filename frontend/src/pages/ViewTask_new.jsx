import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTaskById, deleteTask } from '../services/taskService';
import './ViewTask.css';

const ViewTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState({});
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchTask();
  }, []);

  const fetchTask = async () => {
    try {
      const data = await getTaskById(id);
      setTask(data);
    } catch (error) {
      console.error('Failed to fetch task:', error);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setDeleting(true);
      try {
        await deleteTask(id);
        navigate('/');
      } catch (error) {
        alert('Failed to delete task');
        console.error(error);
        setDeleting(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-page">
        <div className="spinner"></div>
        <p>Loading task...</p>
      </div>
    );
  }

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
    <div className="view-task">
      <div className="task-container">
        <div className="task-header">
          <button className="btn-back" onClick={() => navigate('/')}>
            <i className="fas fa-arrow-left"></i> Back
          </button>
          <h1>{task.title}</h1>
        </div>

        <div className="task-content">
          <div className="status-badge" style={{ backgroundColor: getStatusColor(task.status) }}>
            <i className={`fas ${getStatusIcon(task.status)}`}></i>
            <span>{task.status}</span>
          </div>

          <div className="description-section">
            <h3><i className="fas fa-align-left"></i> Description</h3>
            <p>{task.description || 'No description provided'}</p>
          </div>

          <div className="meta-section">
            <div className="meta-item">
              <span className="meta-label"><i className="fas fa-calendar-alt"></i> Created On</span>
              <span className="meta-value">{new Date(task.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label"><i className="fas fa-clock"></i> Time</span>
              <span className="meta-value">{new Date(task.createdAt).toLocaleTimeString()}</span>
            </div>
          </div>

          <div className="task-actions">
            <button className="btn-edit" onClick={() => navigate(`/edit/${id}`)}>
              <i className="fas fa-edit"></i> Edit Task
            </button>
            <button className="btn-delete" onClick={handleDelete} disabled={deleting}>
              {deleting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Deleting...
                </>
              ) : (
                <>
                  <i className="fas fa-trash"></i> Delete Task
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewTask;
