import api from './api';

/**
 * Package Service
 * Handles API calls related to relief packages
 */
const packageService = {
  // Get all packages
  getAllPackages: async () => {
    const response = await api.get('/packages');
    return response.data;
  },

  // Get single package
  getPackage: async (id) => {
    const response = await api.get(`/packages/${id}`);
    return response.data;
  },

  // Create new package
  createPackage: async (packageData) => {
    const response = await api.post('/packages', packageData);
    return response.data;
  },

  // Update package status
  updatePackageStatus: async (id, statusData) => {
    const response = await api.patch(`/packages/${id}/status`, statusData);
    return response.data;
  },

  // Get package ledger (blockchain)
  getPackageLedger: async (id) => {
    const response = await api.get(`/packages/${id}/ledger`);
    return response.data;
  },

  // Get package statistics
  getPackageStats: async () => {
    const response = await api.get('/packages/stats/overview');
    return response.data;
  }
};

export default packageService;
