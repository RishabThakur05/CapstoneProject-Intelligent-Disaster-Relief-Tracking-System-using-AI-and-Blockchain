const ReliefPackage = require('../models/ReliefPackage');
const BlockchainService = require('../services/blockchainService');

/**
 * @route   GET /api/packages
 * @desc    Get all packages
 * @access  Private
 */
exports.getAllPackages = async (req, res) => {
  try {
    const packages = await ReliefPackage.find()
      .populate('sourceOrg', 'name organization')
      .populate('destinationRegion', 'name state')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: packages.length,
      data: packages
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * @route   GET /api/packages/:id
 * @desc    Get single package
 * @access  Private
 */
exports.getPackage = async (req, res) => {
  try {
    const package = await ReliefPackage.findById(req.params.id)
      .populate('sourceOrg', 'name organization')
      .populate('destinationRegion', 'name state')
      .populate('history.updatedBy', 'name role');

    if (!package) {
      return res.status(404).json({ message: 'Package not found' });
    }

    res.json({
      success: true,
      data: package
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * @route   POST /api/packages
 * @desc    Create new relief package
 * @access  Private (NGO, Government, Admin)
 */
exports.createPackage = async (req, res) => {
  try {
    const { type, quantity, destinationRegion } = req.body;

    // Generate unique package ID
    const packageId = `PKG-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create package
    const package = await ReliefPackage.create({
      packageId,
      type,
      quantity,
      sourceOrg: req.user._id,
      destinationRegion,
      status: 'Created',
      history: [{
        status: 'Created',
        location: 'Origin',
        updatedBy: req.user._id,
        timestamp: new Date(),
        notes: 'Package created'
      }]
    });

    // Add initial ledger entry (blockchain)
    await BlockchainService.addEntry(
      packageId,
      'Created',
      req.user._id,
      'Origin',
      'Package created and registered'
    );

    const populatedPackage = await ReliefPackage.findById(package._id)
      .populate('sourceOrg', 'name organization')
      .populate('destinationRegion', 'name state');

    res.status(201).json({
      success: true,
      data: populatedPackage
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * @route   PATCH /api/packages/:id/status
 * @desc    Update package status
 * @access  Private (NGO, Government, Volunteer, Admin)
 */
exports.updatePackageStatus = async (req, res) => {
  try {
    const { status, location, notes } = req.body;

    const package = await ReliefPackage.findById(req.params.id);

    if (!package) {
      return res.status(404).json({ message: 'Package not found' });
    }

    // Update package
    package.status = status;
    package.currentLocation = location || package.currentLocation;
    package.history.push({
      status,
      location: location || package.currentLocation,
      updatedBy: req.user._id,
      timestamp: new Date(),
      notes: notes || ''
    });

    await package.save();

    // Add ledger entry (blockchain)
    await BlockchainService.addEntry(
      package.packageId,
      status,
      req.user._id,
      location || package.currentLocation,
      notes || `Status updated to ${status}`
    );

    const updatedPackage = await ReliefPackage.findById(package._id)
      .populate('sourceOrg', 'name organization')
      .populate('destinationRegion', 'name state')
      .populate('history.updatedBy', 'name role');

    res.json({
      success: true,
      data: updatedPackage
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * @route   GET /api/packages/:id/ledger
 * @desc    Get blockchain ledger for a package
 * @access  Private
 */
exports.getPackageLedger = async (req, res) => {
  try {
    const package = await ReliefPackage.findById(req.params.id);

    if (!package) {
      return res.status(404).json({ message: 'Package not found' });
    }

    // Get ledger entries
    const ledger = await BlockchainService.getPackageLedger(package.packageId);

    // Verify chain integrity
    const verification = await BlockchainService.verifyChain(package.packageId);

    res.json({
      success: true,
      packageId: package.packageId,
      ledger,
      verification
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * @route   GET /api/packages/stats/overview
 * @desc    Get package statistics
 * @access  Private
 */
exports.getPackageStats = async (req, res) => {
  try {
    const total = await ReliefPackage.countDocuments();
    const delivered = await ReliefPackage.countDocuments({ status: 'Delivered' });
    const inTransit = await ReliefPackage.countDocuments({ status: 'In Transit' });
    const delayed = await ReliefPackage.countDocuments({ status: 'Delayed' });
    const lost = await ReliefPackage.countDocuments({ status: 'Lost' });

    res.json({
      success: true,
      stats: {
        total,
        delivered,
        inTransit,
        delayed,
        lost,
        deliveryRate: total > 0 ? ((delivered / total) * 100).toFixed(2) : 0
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
