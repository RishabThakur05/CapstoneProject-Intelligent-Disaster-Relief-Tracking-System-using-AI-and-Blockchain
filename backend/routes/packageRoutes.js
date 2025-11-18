const express = require('express');
const router = express.Router();
const {
  getAllPackages,
  getPackage,
  createPackage,
  updatePackageStatus,
  getPackageLedger,
  getPackageStats
} = require('../controllers/packageController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// All package routes require authentication
router.use(authMiddleware);

router.get('/', getAllPackages);
router.get('/stats/overview', getPackageStats);
router.get('/:id', getPackage);
router.get('/:id/ledger', getPackageLedger);

router.post('/', roleMiddleware('Admin', 'NGO', 'Government'), createPackage);
router.patch('/:id/status', roleMiddleware('Admin', 'NGO', 'Government', 'Volunteer'), updatePackageStatus);

module.exports = router;
