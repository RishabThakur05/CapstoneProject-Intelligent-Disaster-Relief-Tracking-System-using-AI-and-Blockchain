const crypto = require('crypto');
const LedgerEntry = require('../models/LedgerEntry');

/**
 * Blockchain Service
 * Simulates blockchain functionality with immutable ledger entries
 */
class BlockchainService {
  /**
   * Calculate SHA256 hash for a ledger entry
   */
  static calculateHash(packageId, action, timestamp, previousHash, actor, location) {
    const data = `${packageId}${action}${timestamp}${previousHash}${actor}${location}`;
    return crypto.createHash('sha256').update(data).digest('hex');
  }

  /**
   * Get the last ledger entry for a package
   */
  static async getLastEntry(packageId) {
    const lastEntry = await LedgerEntry.findOne({ packageId })
      .sort({ blockIndex: -1 })
      .limit(1);
    return lastEntry;
  }

  /**
   * Create a new ledger entry (add block to chain)
   */
  static async addEntry(packageId, action, actor, location = '', notes = '') {
    try {
      // Get previous entry
      const lastEntry = await this.getLastEntry(packageId);
      
      const previousHash = lastEntry ? lastEntry.hash : '0';
      const blockIndex = lastEntry ? lastEntry.blockIndex + 1 : 0;
      const timestamp = new Date();

      // Calculate hash for this entry
      const hash = this.calculateHash(
        packageId,
        action,
        timestamp.toISOString(),
        previousHash,
        actor.toString(),
        location
      );

      // Create ledger entry
      const entry = await LedgerEntry.create({
        packageId,
        action,
        actor,
        location,
        notes,
        timestamp,
        previousHash,
        hash,
        blockIndex
      });

      return entry;
    } catch (error) {
      console.error('Error adding ledger entry:', error);
      throw error;
    }
  }

  /**
   * Get complete ledger chain for a package
   */
  static async getPackageLedger(packageId) {
    const entries = await LedgerEntry.find({ packageId })
      .sort({ blockIndex: 1 })
      .populate('actor', 'name email role organization');
    
    return entries;
  }

  /**
   * Verify integrity of the blockchain for a package
   */
  static async verifyChain(packageId) {
    const entries = await this.getPackageLedger(packageId);
    
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      
      // Recalculate hash
      const calculatedHash = this.calculateHash(
        entry.packageId,
        entry.action,
        entry.timestamp.toISOString(),
        entry.previousHash,
        entry.actor._id.toString(),
        entry.location
      );

      // Check if hash matches
      if (calculatedHash !== entry.hash) {
        return { valid: false, tamperedBlock: i };
      }

      // Check if previousHash matches (except for genesis block)
      if (i > 0 && entry.previousHash !== entries[i - 1].hash) {
        return { valid: false, tamperedBlock: i };
      }
    }

    return { valid: true, message: 'Chain is valid' };
  }
}

module.exports = BlockchainService;
