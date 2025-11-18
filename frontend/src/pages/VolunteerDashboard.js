import React, { useState } from 'react';
import packageService from '../services/packageService';
import '../styles/Dashboard.css';

/**
 * Volunteer Dashboard Component
 * Update package status from the field
 */
const VolunteerDashboard = () => {
  const [packageId, setPackageId] = useState('');
  const [packageData, setPackageData] = useState(null);
  const [updateForm, setUpdateForm] = useState({
    status: 'In Transit',
    location: '',
    notes: ''
  });
  const [message, setMessage] = useState('');

  const searchPackage = async () => {
    try {
      // Search by package ID (would need backend support)
      const packages = await packageService.getAllPackages();
      const found = packages.data.find(pkg => pkg.packageId === packageId);
      
      if (found) {
        setPackageData(found);
        setMessage('');
      } else {
        setMessage('Package not found');
        setPackageData(null);
      }
    } catch (error) {
      setMessage('Error searching package');
      console.error(error);
    }
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    try {
      await packageService.updatePackageStatus(packageData._id, updateForm);
      setMessage('Status updated successfully!');
      setPackageData(null);
      setPackageId('');
      setUpdateForm({ status: 'In Transit', location: '', notes: '' });
    } catch (error) {
      setMessage('Error updating status');
      console.error(error);
    }
  };

  return (
    <div className="dashboard-container">
      <h1>Volunteer Dashboard</h1>
      <p>Update relief package status from the field</p>

      <div className="search-section">
        <h3>Search Package</h3>
        <div className="search-form">
          <input
            type="text"
            placeholder="Enter Package ID (e.g., PKG-123456)"
            value={packageId}
            onChange={(e) => setPackageId(e.target.value)}
          />
          <button className="btn-primary" onClick={searchPackage}>
            Search
          </button>
        </div>
        {message && <p className="message">{message}</p>}
      </div>

      {packageData && (
        <div className="package-details">
          <h3>Package Details</h3>
          <div className="details-grid">
            <p><strong>Package ID:</strong> {packageData.packageId}</p>
            <p><strong>Type:</strong> {packageData.type}</p>
            <p><strong>Quantity:</strong> {packageData.quantity}</p>
            <p><strong>Current Status:</strong> {packageData.status}</p>
            <p><strong>Destination:</strong> {packageData.destinationRegion?.name}</p>
          </div>

          <form onSubmit={handleUpdateStatus} className="update-form">
            <h4>Update Status</h4>
            
            <div className="form-group">
              <label>New Status</label>
              <select
                value={updateForm.status}
                onChange={(e) => setUpdateForm({ ...updateForm, status: e.target.value })}
              >
                <option value="Dispatched">Dispatched</option>
                <option value="In Transit">In Transit</option>
                <option value="Delivered">Delivered</option>
                <option value="Delayed">Delayed</option>
              </select>
            </div>

            <div className="form-group">
              <label>Current Location</label>
              <input
                type="text"
                value={updateForm.location}
                onChange={(e) => setUpdateForm({ ...updateForm, location: e.target.value })}
                placeholder="e.g., Checkpoint A, City Name"
                required
              />
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={updateForm.notes}
                onChange={(e) => setUpdateForm({ ...updateForm, notes: e.target.value })}
                placeholder="Any additional information..."
                rows="3"
              />
            </div>

            <button type="submit" className="btn-primary">
              Update Status
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default VolunteerDashboard;
