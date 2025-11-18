import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import regionService from '../services/regionService';
import packageService from '../services/packageService';
import '../styles/Home.css';

/**
 * Home Page Component
 * Public view showing overall statistics and transparency
 */
const Home = () => {
  const [stats, setStats] = useState(null);
  const [highRiskRegions, setHighRiskRegions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, regionsRes] = await Promise.all([
        packageService.getPackageStats(),
        regionService.getHighRiskRegions()
      ]);

      setStats(statsRes.stats);
      setHighRiskRegions(regionsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home-container">
      <section className="hero">
        <h1>Intelligent Disaster Relief Tracking System</h1>
        <p>Ensuring transparency and accountability in disaster relief distribution</p>
        <div className="hero-features">
          <div className="feature">
            <span className="icon">🤖</span>
            <h3>AI-Powered Predictions</h3>
            <p>Smart risk assessment and resource allocation</p>
          </div>
          <div className="feature">
            <span className="icon">🔗</span>
            <h3>Blockchain Transparency</h3>
            <p>Immutable tracking of every relief package</p>
          </div>
          <div className="feature">
            <span className="icon">📍</span>
            <h3>Real-Time Tracking</h3>
            <p>Monitor relief distribution in real-time</p>
          </div>
        </div>
      </section>

      {stats && (
        <section className="stats-section">
          <h2>Relief Distribution Statistics</h2>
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
            <div className="stat-card">
              <h3>{stats.deliveryRate}%</h3>
              <p>Delivery Rate</p>
            </div>
          </div>
        </section>
      )}

      <section className="regions-section">
        <h2>High-Risk Regions</h2>
        {highRiskRegions.length > 0 ? (
          <div className="regions-grid">
            {highRiskRegions.slice(0, 6).map((region) => (
              <div key={region._id} className={`region-card ${region.riskLevel.toLowerCase()}`}>
                <h3>{region.name}</h3>
                <p className="region-state">{region.state}</p>
                <span className={`risk-badge ${region.riskLevel.toLowerCase()}`}>
                  {region.riskLevel} Risk
                </span>
                <div className="region-needs">
                  <p>Food: {region.predictedNeeds.foodKits}</p>
                  <p>Water: {region.predictedNeeds.waterBottles}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No high-risk regions at the moment</p>
        )}
        <Link to="/regions" className="btn-primary">View All Regions</Link>
      </section>
    </div>
  );
};

export default Home;
