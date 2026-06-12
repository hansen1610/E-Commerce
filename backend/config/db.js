const mongoose = require('mongoose');

/**
 * Production-Safe Database Connection
 * Configured for Replica Set support and transactional consistency.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/marketplace?replicaSet=rs0';
  
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log('[DB_READY]', { host: mongoose.connection.host });
  } catch (err) {
    console.error('[DB_FATAL]', { error: err.message });
    process.exit(1);
  }
};

module.exports = connectDB;
