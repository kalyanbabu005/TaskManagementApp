import React, { useEffect, useState } from 'react';
import TaskCard from '../components/TaskCard';
import { getTasks } from '../services/taskService';
import './Dashboard.css';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    }
    setLoading(false);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1><i className="fas fa-list-check"></i> My Tasks</h1>
        <p className="task-count">{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}</p>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading tasks...</p>
        </div>
      ) : tasks.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-inbox"></i>
          <h2>No Tasks Yet</h2>
          <p>Create your first task to get started!</p>
        </div>
      ) : (
        <div className="tasks-grid">
          {tasks.map(task => (
            <TaskCard key={task.id || task._id} task={task} onTaskDeleted={fetchTasks} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;