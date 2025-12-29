import React, { useState } from 'react'; import { createTask } from '../services/taskService'; import { useNavigate } from 'react-router-dom';
import './CreateTask.css';

const CreateTask = () => {
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!title.trim()) {
			alert('Title is required!');
			return;
		}
    
		setLoading(true);
		try {
			await createTask({ title, description });
			navigate('/');
		} catch (error) {
			alert('Failed to create task');
			console.error(error);
		}
		setLoading(false);
	};

	return (
		<div className="create-task">
			<div className="form-container">
				<div className="form-header">
					<h1><i className="fas fa-plus-circle"></i> Create New Task</h1>
					<p>Add a new task to your list</p>
				</div>

				<form onSubmit={handleSubmit} className="task-form">
					<div className="form-group">
						<label htmlFor="title"><i className="fas fa-heading"></i> Task Title</label>
						<input
							type="text"
							id="title"
							className="form-control"
							placeholder="Enter task title..."
							value={title}
							onChange={e => setTitle(e.target.value)}
							required
						/>
					</div>

					<div className="form-group">
						<label htmlFor="description"><i className="fas fa-align-left"></i> Description</label>
						<textarea
							id="description"
							className="form-control"
							placeholder="Enter task description (optional)..."
							value={description}
							onChange={e => setDescription(e.target.value)}
							rows="6"
						/>
					</div>

					<div className="form-actions">
						<button type="submit" className="btn-submit" disabled={loading}>
							{loading ? (
								<>
									<i className="fas fa-spinner fa-spin"></i> Creating...
								</>
							) : (
								<>
									<i className="fas fa-check"></i> Create Task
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

export default CreateTask;