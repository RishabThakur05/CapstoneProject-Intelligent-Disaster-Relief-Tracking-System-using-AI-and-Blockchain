import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import packageService from '../services/packageService';
import regionService from '../services/regionService';
import '../styles/Dashboard.css';

/**
 * Dashboard Component for NGO/Government
 * Create and manage relief packages
 */
const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [packages, setPackages] = useState([]);
  const [regions, setRegions] = useState([]);
  const [stats, setStats] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'Food',
    quantity: '',
    destinationRegion: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [packagesRes, regionsRes, statsRes] = await Promise.all([
        packageService.getAllPackages(),
        regionService.getAllRegions(),
        packageService.getPackageStats()
      ]);

      setPackages(packagesRes.data);
      setRegions(regionsRes.data);
      setStats(statsRes.stats);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePackage = async (e) => {
    e.preventDefault();
    try {
      await packageService.createPackage(formData);
      setShowCreateForm(false);
      setFormData({ type: 'Food', quantity: '', destinationRegion: '' });
      fetchData();
    } catch (error) {
      console.error('Error creating package:', error);
      alert('Failed to create package');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard-container">
      <h1>Dashboard - {user.organization || user.role}</h1>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.total}</h3>
            <p>Total Packages</p>
          </div>
          <div className="stat-card success">
            <h3>{stats.delivered}</h3>
            <p>Delivered</p>
          </div>
          <div className="stat-card warning">
            <h3>{stats.inTransit}</h3>
            <p>In Transit</p>
          </div>
          <div className="stat-card danger">
            <h3>{stats.delayed}</h3>
            <p>Delayed</p>
          </div>
        </div>
      )}

      <div className="dashboard-actions">
        <button 
          className="btn-primary" 
          onClick={() => setShowCreateForm(!showCreateForm)}
        >
          {showCreateForm ? 'Cancel' : 'Create New Package'}
        </button>
      </div>

      {showCreateForm && (
        <div className="create-form">
          <h3>Create Relief Package</h3>
          <form onSubmit={handleCreatePackage}>
            <div className="form-group">
              <label>Package Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="Food">Food</option>
                <option value="Water">Water</option>
                <option value="Medicine">Medicine</option>
                <option value="Shelter">Shelter</option>
                <option value="Mixed">Mixed</option>
              </select>
            </div>

            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
                min="1"
              />
            </div>

            <div className="form-group">
              <label>Destination Region</label>
              <select
                value={formData.destinationRegion}
                onChange={(e) => setFormData({ ...formData, destinationRegion: e.target.value })}
                required
              >
                <option value="">Select Region</option>
                {regions.map((region) => (
                  <option key={region._id} value={region._id}>
                    {region.name}, {region.state} ({region.riskLevel} Risk)
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn-primary">Create Package</button>
          </form>
        </div>
      )}

      <div className="packages-section">
        <h2>Your Packages</h2>
        <div className="packages-table">
          <table>
            <thead>
              <tr>
                <th>Package ID</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((pkg) => (
                <tr key={pkg._id}>
                  <td>{pkg.packageId}</td>
                  <td>{pkg.type}</td>
                  <td>{pkg.quantity}</td>
                  <td>{pkg.destinationRegion?.name}</td>
                  <td>
                    <span className={`status-badge ${pkg.status.toLowerCase().replace(' ', '-')}`}>
                      {pkg.status}
                    </span>
                  </td>
                  <td>{new Date(pkg.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
