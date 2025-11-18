import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import packageService from '../services/packageService';
import '../styles/PackageDetails.css';

/**
 * Package Details Component
 * Shows package information and blockchain ledger
 */
const PackageDetails = () => {
  const { id } = useParams();
  const [packageData, setPackageData] = useState(null);
  const [ledger, setLedger] = useState([]);
  const [verification, setVerification] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPackageDetails();
  }, [id]);

  const fetchPackageDetails = async () => {
    try {
      const [pkgRes, ledgerRes] = await Promise.all([
        packageService.getPackage(id),
        packageService.getPackageLedger(id)
      ]);

      setPackageData(pkgRes.data);
      setLedger(ledgerRes.ledger);
      setVerification(ledgerRes.verification);
    } catch (error) {
      console.error('Error fetching package details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!packageData) return <div>Package not found</div>;

  return (
    <div className="package-details-container">
      <h1>Package Details</h1>

      <div className="package-info">
        <h2>{packageData.packageId}</h2>
        <div className="info-grid">
          <div className="info-item">
            <label>Type:</label>
            <span>{packageData.type}</span>
          </div>
          <div className="info-item">
            <label>Quantity:</label>
            <span>{packageData.quantity}</span>
          </div>
          <div className="info-item">
            <label>Status:</label>
            <span className={`status-badge ${packageData.status.toLowerCase().replace(' ', '-')}`}>
              {packageData.status}
            </span>
          </div>
          <div className="info-item">
            <label>Source:</label>
            <span>{packageData.sourceOrg?.organization || packageData.sourceOrg?.name}</span>
          </div>
          <div className="info-item">
            <label>Destination:</label>
            <span>{packageData.destinationRegion?.name}, {packageData.destinationRegion?.state}</span>
          </div>
          <div className="info-item">
            <label>Current Location:</label>
            <span>{packageData.currentLocation || 'N/A'}</span>
          </div>
        </div>
      </div>

      <div className="blockchain-section">
        <h2>🔗 Blockchain Ledger (Immutable History)</h2>
        {verification && (
          <div className={`verification ${verification.valid ? 'valid' : 'invalid'}`}>
            {verification.valid ? '✓ Chain Verified' : '✗ Chain Tampered'}
          </div>
        )}

        <div className="ledger-timeline">
          {ledger.map((entry, index) => (
            <div key={entry._id} className="ledger-entry">
              <div className="entry-index">Block {entry.blockIndex}</div>
              <div className="entry-content">
                <h4>{entry.action}</h4>
                <p><strong>Actor:</strong> {entry.actor?.name} ({entry.actor?.role})</p>
                <p><strong>Location:</strong> {entry.location || 'N/A'}</p>
                <p><strong>Time:</strong> {new Date(entry.timestamp).toLocaleString()}</p>
                {entry.notes && <p><strong>Notes:</strong> {entry.notes}</p>}
                <div className="hash-info">
                  <p className="hash"><strong>Hash:</strong> {entry.hash.substring(0, 16)}...</p>
                  <p className="prev-hash"><strong>Prev:</strong> {entry.previousHash.substring(0, 16)}...</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PackageDetails;
