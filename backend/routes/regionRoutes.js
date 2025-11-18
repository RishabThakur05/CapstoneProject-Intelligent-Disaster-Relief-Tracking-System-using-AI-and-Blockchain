const express = require('express');
const router = express.Router();
const {
  getAllRegions,
  getRegion,
  createRegion,
  predictRegionRisk,
  getHighRiskRegions
} = require('../controllers/regionController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// Public routes
router.get('/', getAllRegions);
router.get('/high-risk', getHighRiskRegions);
router.get('/:id', getRegion);

// Protected routes
router.post('/', authMiddleware, roleMiddleware('Admin'), createRegion);
router.post('/predict', authMiddleware, roleMiddleware('Admin', 'NGO', 'Government'), predictRegionRisk);

module.exports = router;
