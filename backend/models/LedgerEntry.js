const mongoose = require('mongoose');

/**
 * Ledger Entry Schema
 * Simulates blockchain-style immutable transaction log
 * Each entry contains a hash linking to previous entry
 */
const ledgerEntrySchema = new mongoose.Schema({
  packageId: {
    type: String,
    required: true,
    index: true
  },
  action: {
    type: String,
    required: true,
    enum: ['Created', 'Dispatched', 'In Transit', 'Delivered', 'Delayed', 'Lost', 'Status Update']
  },
  actor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  location: {
    type: String,
    default: ''
  },
  notes: {
    type: String,
    default: ''
  },
  timestamp: {
    type: Date,
    default: Date.now,
    required: true
  },
  previousHash: {
    type: String,
    default: '0'
  },
  hash: {
    type: String,
    required: true,
    unique: true
  },
  blockIndex: {
    type: Number,
    required: true
  }
}, {
  timestamps: false
});

// Index for efficient querying
ledgerEntrySchema.index({ packageId: 1, blockIndex: 1 });

module.exports = mongoose.model('LedgerEntry', ledgerEntrySchema);
