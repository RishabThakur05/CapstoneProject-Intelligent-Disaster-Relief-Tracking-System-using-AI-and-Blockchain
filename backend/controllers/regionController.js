const Region = require('../models/Region');
const AIService = require('../services/aiService');

/**
 * @route   GET /api/regions
 * @desc    Get all regions
 * @access  Public
 */
exports.getAllRegions = async (req, res) => {
  try {
    const regions = await Region.find().sort({ riskLevel: -1, createdAt: -1 });
    res.json({
      success: true,
      count: regions.length,
      data: regions
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * @route   GET /api/regions/:id
 * @desc    Get single region
 * @access  Public
 */
exports.getRegion = async (req, res) => {
  try {
    const region = await Region.findById(req.params.id);
    
    if (!region) {
      return res.status(404).json({ message: 'Region not found' });
    }

    res.json({
      success: true,
      data: region
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * @route   POST /api/regions
 * @desc    Create new region
 * @access  Private (Admin only)
 */
exports.createRegion = async (req, res) => {
  try {
    const region = await Region.create(req.body);
    
    res.status(201).json({
      success: true,
      data: region
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * @route   POST /api/regions/predict
 * @desc    Predict risk and needs for a region using AI
 * @access  Private (Admin, NGO, Government)
 */
exports.predictRegionRisk = async (req, res) => {
  try {
    const { regionId, population, disasterType, pastDisasters, weatherSeverity } = req.body;

    // Get AI prediction
    const prediction = AIService.predictRisk({
      population,
      disasterType,
      pastDisasters,
      weatherSeverity
    });

    // Update region if regionId provided
    if (regionId) {
      const region = await Region.findByIdAndUpdate(
        regionId,
        {
          riskLevel: prediction.riskLevel,
          predictedNeeds: prediction.predictedNeeds,
          lastUpdated: Date.now()
        },
        { new: true }
      );

      return res.json({
        success: true,
        data: region,
        prediction: {
          riskScore: prediction.riskScore,
          confidence: prediction.confidence,
          recommendations: prediction.recommendations
        }
      });
    }

    // Return prediction without updating
    res.json({
      success: true,
      prediction
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * @route   GET /api/regions/high-risk
 * @desc    Get high-risk regions
 * @access  Public
 */
exports.getHighRiskRegions = async (req, res) => {
  try {
    const regions = await Region.find({
      riskLevel: { $in: ['High', 'Critical'] }
    }).sort({ riskLevel: -1 });

    res.json({
      success: true,
      count: regions.length,
      data: regions
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
