import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link className="navbar-brand" to="/">
          <i className="fas fa-tasks"></i> TaskManager
        </Link>
        <div className="navbar-buttons">
          <Link className="btn btn-primary" to="/create">
            <i className="fas fa-plus"></i> Create Task
          </Link>
          <Link className="btn btn-secondary" to="/">
            <i className="fas fa-home"></i> Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;