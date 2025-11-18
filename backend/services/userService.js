const User = require('../models/User');

/**
 * User Service
 * Additional user-related business logic
 */
class UserService {
  /**
   * Get users by role
   */
  static async getUsersByRole(role) {
    return await User.find({ role, isActive: true }).select('-password');
  }

  /**
   * Get user statistics
   */
  static async getUserStats() {
    const total = await User.countDocuments();
    const active = await User.countDocuments({ isActive: true });
    const byRole = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);

    return {
      total,
      active,
      inactive: total - active,
      byRole: byRole.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {})
    };
  }
}

module.exports = UserService;
