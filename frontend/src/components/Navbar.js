import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/Navbar.css';

/**
 * Navigation Bar Component
 * Shows different links based on user role
 */
const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🌍 Disaster Relief System
        </Link>

        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/regions">Regions</Link></li>

          {user ? (
            <>
              {(user.role === 'Admin' || user.role === 'NGO' || user.role === 'Government') && (
                <li><Link to="/dashboard">Dashboard</Link></li>
              )}
              {user.role === 'Volunteer' && (
                <li><Link to="/volunteer">Volunteer</Link></li>
              )}
              {user.role === 'Admin' && (
                <li><Link to="/admin">Admin</Link></li>
              )}
              <li className="user-info">
                <span>{user.name} ({user.role})</span>
              </li>
              <li>
                <button onClick={handleLogout} className="btn-logout">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
