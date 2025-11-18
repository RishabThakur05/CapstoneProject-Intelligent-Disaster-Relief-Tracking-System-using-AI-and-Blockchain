import React, { useState, useEffect } from 'react';
import regionService from '../services/regionService';
import '../styles/Regions.css';

/**
 * Regions List Component
 * Public view of all disaster-affected regions
 */
const RegionsList = () => {
  const [regions, setRegions] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRegions();
  }, []);

  const fetchRegions = async () => {
    try {
      const response = await regionService.getAllRegions();
      setRegions(response.data);
    } catch (error) {
      console.error('Error fetching regions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRegions = filter === 'All' 
    ? regions 
    : regions.filter(r => r.riskLevel === filter);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="regions-container">
      <h1>Disaster-Affected Regions</h1>
      
      <div className="filter-section">
        <button 
          className={filter === 'All' ? 'active' : ''} 
          onClick={() => setFilter('All')}
        >
          All Regions
        </button>
        <button 
          className={filter === 'Critical' ? 'active critical' : ''} 
          onClick={() => setFilter('Critical')}
        >
          Critical
        </button>
        <button 
          className={filter === 'High' ? 'active high' : ''} 
          onClick={() => setFilter('High')}
        >
          High Risk
        </button>
        <button 
          className={filter === 'Medium' ? 'active medium' : ''} 
          onClick={() => setFilter('Medium')}
        >
          Medium Risk
        </button>
        <button 
          className={filter === 'Low' ? 'active low' : ''} 
          onClick={() => setFilter('Low')}
        >
          Low Risk
        </button>
      </div>

      <div className="regions-grid">
        {filteredRegions.map((region) => (
          <div key={region._id} className={`region-card ${region.riskLevel.toLowerCase()}`}>
            <div className="region-header">
              <h3>{region.name}</h3>
              <span className={`risk-badge ${region.riskLevel.toLowerCase()}`}>
                {region.riskLevel}
              </span>
            </div>
            
            <div className="region-body">
              <p className="region-location">📍 {region.state}, {region.country}</p>
              <p className="region-disaster">⚠️ {region.disasterType}</p>
              <p className="region-population">👥 Population: {region.population.toLocaleString()}</p>
              
              <div className="predicted-needs">
                <h4>Predicted Needs:</h4>
                <div className="needs-grid">
                  <div className="need-item">
                    <span>🍱</span>
                    <p>{region.predictedNeeds.foodKits} Food Kits</p>
                  </div>
                  <div className="need-item">
                    <span>💧</span>
                    <p>{region.predictedNeeds.waterBottles} Water</p>
                  </div>
                  <div className="need-item">
                    <span>💊</span>
                    <p>{region.predictedNeeds.medicineKits} Medicine</p>
                  </div>
                  <div className="need-item">
                    <span>🏠</span>
                    <p>{region.predictedNeeds.shelterKits} Shelter</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRegions.length === 0 && (
        <p className="no-results">No regions found for this filter.</p>
      )}
    </div>
  );
};

export default RegionsList;
