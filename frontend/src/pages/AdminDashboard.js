import React, { useState, useEffect } from 'react';
import api from '../services/api';
import regionService from '../services/regionService';
import '../styles/Dashboard.css';

/**
 * Admin Dashboard Component
 * Manage users, regions, and view system-wide statistics
 */
const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [regions, setRegions] = useState([]);
  const [activeTab, setActiveTab] = useState('users');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, regionsRes] = await Promise.all([
        api.get('/users'),
        regionService.getAllRegions()
      ]);

      setUsers(usersRes.data.data);
      setRegions(regionsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleUserActive = async (userId) => {
    try {
      await api.patch(`/users/${userId}/toggle-active`);
      fetchData();
    } catch (error) {
      console.error('Error toggling user:', error);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>

      <div className="tabs">
        <button
          className={activeTab === 'users' ? 'active' : ''}
          onClick={() => setActiveTab('users')}
        >
          Users Management
        </button>
        <button
          className={activeTab === 'regions' ? 'active' : ''}
          onClick={() => setActiveTab('regions')}
        >
          Regions Overview
        </button>
      </div>

      {activeTab === 'users' && (
        <div className="users-section">
          <h2>Users ({users.length})</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Organization</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.organization || '-'}</td>
                  <td>
                    <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn-small"
                      onClick={() => toggleUserActive(user._id)}
                    >
                      {user.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'regions' && (
        <div className="regions-section">
          <h2>Regions Overview</h2>
          <div className="regions-grid">
            {regions.map((region) => (
              <div key={region._id} className={`region-card ${region.riskLevel.toLowerCase()}`}>
                <h3>{region.name}</h3>
                <p>{region.state}</p>
                <span className={`risk-badge ${region.riskLevel.toLowerCase()}`}>
                  {region.riskLevel} Risk
                </span>
                <div className="region-info">
                  <p>Population: {region.population.toLocaleString()}</p>
                  <p>Disaster Type: {region.disasterType}</p>
                  <h4>Predicted Needs:</h4>
                  <ul>
                    <li>Food: {region.predictedNeeds.foodKits}</li>
                    <li>Water: {region.predictedNeeds.waterBottles}</li>
                    <li>Medicine: {region.predictedNeeds.medicineKits}</li>
                    <li>Shelter: {region.predictedNeeds.shelterKits}</li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
