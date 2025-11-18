const mongoose = require('mongoose');

/**
 * Relief Package Schema
 * Tracks relief supplies from dispatch to delivery
 */
const reliefPackageSchema = new mongoose.Schema({
  packageId: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    enum: ['Food', 'Water', 'Medicine', 'Shelter', 'Mixed'],
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  sourceOrg: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  destinationRegion: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Region',
    required: true
  },
  status: {
    type: String,
    enum: ['Created', 'Dispatched', 'In Transit', 'Delivered', 'Delayed', 'Lost'],
    default: 'Created'
  },
  currentLocation: {
    type: String,
    default: ''
  },
  history: [{
    status: String,
    location: String,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    notes: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ReliefPackage', reliefPackageSchema);
