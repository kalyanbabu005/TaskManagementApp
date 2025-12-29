import React, { useEffect, useState } from 'react'; import { useParams, useNavigate } from 'react-router-dom'; import { getTaskById, deleteTask } from '../services/taskService';
const ViewTask = () => { const { id } = useParams(); const navigate = useNavigate(); const [task, setTask] = useState({});
useEffect(() => { fetchTask(); }, []);
const fetchTask = async () => { const data = await getTaskById(id); setTask(data); };
const handleDelete = async () => { await deleteTask(id); navigate('/'); };
return (<div className="container mt-3"><h2>View Task</h2><h4>{task.title}</h4><p>{task.description}</p><p><strong>Status:</strong> {task.status}</p><button className="btn btn-danger" onClick={handleDelete}>Delete</button></div>);};
export default ViewTask;