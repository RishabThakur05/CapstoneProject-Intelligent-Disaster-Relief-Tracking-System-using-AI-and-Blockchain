const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  toggleUserActive,
  updateUserRole
} = require('../controllers/userController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// All user management routes require Admin role
router.use(authMiddleware, roleMiddleware('Admin'));

router.get('/', getAllUsers);
router.patch('/:id/toggle-active', toggleUserActive);
router.patch('/:id/role', updateUserRole);

module.exports = router;
