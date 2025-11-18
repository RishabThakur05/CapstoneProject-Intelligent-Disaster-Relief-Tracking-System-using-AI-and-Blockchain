const mongoose = require('mongoose');

/**
 * Region Schema
 * Stores disaster-affected regions with AI-predicted risk levels
 */
const regionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide region name'],
    trim: true
  },
  state: {
    type: String,
    required: true
  },
  country: {
    type: String,
    default: 'India'
  },
  coordinates: {
    latitude: {
      type: Number,
      required: true
    },
    longitude: {
      type: Number,
      required: true
    }
  },
  riskLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Low'
  },
  predictedNeeds: {
    foodKits: { type: Number, default: 0 },
    waterBottles: { type: Number, default: 0 },
    medicineKits: { type: Number, default: 0 },
    shelterKits: { type: Number, default: 0 }
  },
  population: {
    type: Number,
    default: 0
  },
  disasterType: {
    type: String,
    enum: ['Flood', 'Earthquake', 'Cyclone', 'Drought', 'Landslide', 'Other'],
    default: 'Other'
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Region', regionSchema);
