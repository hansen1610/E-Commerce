require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const mongoose = require('mongoose');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Connect to MongoDB
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════════╗
║     🛒 Marketplace Engine v2 (Hardened)          ║
║     ─────────────────────────────────────────    ║
║     Port    : ${PORT}                              ║
║     Mode    : ${process.env.NODE_ENV || 'development'}                      ║
║     Health  : http://localhost:${PORT}/api/health    ║
╚══════════════════════════════════════════════════╝
    `);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (err) => {
    console.log(`Unhandled Rejection: ${err.message}`);
    server.close(() => process.exit(1));
  });

  // Graceful Shutdown
  const gracefulShutdown = (signal) => {
    console.info(`\n${signal} received. Closing server...`);
    server.close(async () => {
      console.info('HTTP server closed.');
      try {
        if (mongoose.connection) {
          await mongoose.connection.close();
          console.info('MongoDB connection closed.');
        }
        process.exit(0);
      } catch (err) {
        console.error('Error during shutdown:', err);
        process.exit(1);
      }
    });
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
};

startServer().catch((err) => {
  console.error('❌ Failed to start server:', err.message);
  process.exit(1);
});
