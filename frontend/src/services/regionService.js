import api from './api';

/**
 * Region Service
 * Handles API calls related to regions
 */
const regionService = {
  // Get all regions
  getAllRegions: async () => {
    const response = await api.get('/regions');
    return response.data;
  },

  // Get single region
  getRegion: async (id) => {
    const response = await api.get(`/regions/${id}`);
    return response.data;
  },

  // Get high-risk regions
  getHighRiskRegions: async () => {
    const response = await api.get('/regions/high-risk');
    return response.data;
  },

  // Create new region
  createRegion: async (regionData) => {
    const response = await api.post('/regions', regionData);
    return response.data;
  },

  // Predict risk for region
  predictRisk: async (predictionData) => {
    const response = await api.post('/regions/predict', predictionData);
    return response.data;
  }
};

export default regionService;
