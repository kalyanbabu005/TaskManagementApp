import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTaskById, updateTask } from '../services/taskService';
import './EditTask.css';

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState({ title: '', description: '', status: 'Pending' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!task.title.trim()) {
      alert('Title is required!');
      return;
    }
    
    setSubmitting(true);
    try {
      await updateTask(id, task);
      navigate('/');
    } catch (error) {
      alert('Failed to update task');
      console.error(error);
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="loading-page">
        <div className="spinner"></div>
        <p>Loading task...</p>
      </div>
    );
  }

  return (
    <div className="edit-task">
      <div className="form-container">
        <div className="form-header">
          <h1><i className="fas fa-edit"></i> Edit Task</h1>
          <p>Update your task details</p>
        </div>

        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <label htmlFor="title"><i className="fas fa-heading"></i> Task Title</label>
            <input
              type="text"
              id="title"
              className="form-control"
              placeholder="Enter task title..."
              value={task.title}
              onChange={e => setTask({ ...task, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description"><i className="fas fa-align-left"></i> Description</label>
            <textarea
              id="description"
              className="form-control"
              placeholder="Enter task description..."
              value={task.description}
              onChange={e => setTask({ ...task, description: e.target.value })}
              rows="6"
            />
          </div>

          <div className="form-group">
            <label htmlFor="status"><i className="fas fa-check-circle"></i> Status</label>
            <select
              id="status"
              className="form-control"
              value={task.status}
              onChange={e => setTask({ ...task, status: e.target.value })}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit" disabled={submitting}>
              {submitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Updating...
                </>
              ) : (
                <>
                  <i className="fas fa-save"></i> Update Task
                </>
              )}
            </button>
            <button type="button" className="btn-cancel" onClick={() => navigate('/')}>
              <i className="fas fa-times"></i> Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTask;
