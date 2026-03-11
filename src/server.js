// ──────────────────────────────────────────────────
//  Server Entry Point
// ──────────────────────────────────────────────────
require('dotenv').config();

const app = require('./app');
const { sequelize } = require('./models');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 3000;

/**
 * Start the server after syncing Sequelize models
 */
const start = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    logger.info('✅  MySQL connection established successfully');

    // Sync models (creates tables if they don't exist)
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    logger.info('✅  Database models synchronized');

    // Start HTTP server
    const server = app.listen(PORT, () => {
      logger.info(`🚀  Server running on http://localhost:${PORT}`);
      logger.info(`📚  API Docs at   http://localhost:${PORT}/api-docs`);
      logger.info(`❤️   Health check  http://localhost:${PORT}/api/health`);
    });

    // ── Graceful Shutdown ──────────────────────────
    const shutdown = async (signal) => {
      logger.info(`\n${signal} received — shutting down gracefully…`);
      server.close(async () => {
        await sequelize.close();
        logger.info('Database connection closed');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (err) {
    logger.error('❌  Unable to start server:', err);
    process.exit(1);
  }
};

start();
