/**
 * Server Entry Point
 * Initializes and starts the Express server
 */

import dotenv from 'dotenv';
import { createApp } from './app.js';

/**
 * Load environment variables from .env file
 * Must be called before any other imports that use process.env
 */
dotenv.config();

/**
 * Validates required environment variables
 * @throws {Error} If required variables are missing
 */
const validateEnvironment = () => {
  const requiredVars = [
    'YOUTUBE_API_KEY',
    'OPENAI_API_KEY',
  ];

  const missingVars = requiredVars.filter((varName) => !process.env[varName]);

  if (missingVars.length > 0) {
    console.error('ERROR: Missing required environment variables:');
    missingVars.forEach((varName) => {
      console.error(`  - ${varName}`);
    });
    console.error('\nPlease create a .env file based on .env.example');
    process.exit(1);
  }
};

/**
 * Starts the HTTP server
 */
const startServer = () => {
  // Validate environment before starting
  validateEnvironment();

  // Create Express app
  const app = createApp();

  // Get port from environment or use default
  const PORT = process.env.PORT || 3000;
  const HOST = '0.0.0.0'; // Listen on all network interfaces

  // Start listening
  const server = app.listen(PORT, HOST, () => {
    console.log('========================================');
    console.log('🚀 AI Creator Website Designer');
    console.log('========================================');
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Server running on: http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
    console.log(`Status: http://localhost:${PORT}/api/status`);
    console.log('========================================');
    console.log('API Endpoints:');
    console.log(`  POST http://localhost:${PORT}/api/design/generate`);
    console.log(`  POST http://localhost:${PORT}/api/design/analyze-channel`);
    console.log('========================================');
  });

  /**
   * Graceful shutdown handler
   * Ensures the server closes cleanly when terminated
   */
  const gracefulShutdown = (signal) => {
    console.log(`\n${signal} received. Starting graceful shutdown...`);
    
    server.close(() => {
      console.log('HTTP server closed');
      process.exit(0);
    });

    // Force shutdown after 10 seconds
    setTimeout(() => {
      console.error('Forced shutdown after timeout');
      process.exit(1);
    }, 10000);
  };

  // Listen for termination signals
  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  /**
   * Handle uncaught exceptions
   * In production, these should be logged to a monitoring service
   */
  process.on('uncaughtException', (error) => {
    console.error('UNCAUGHT EXCEPTION! Shutting down...');
    console.error(error);
    process.exit(1);
  });

  /**
   * Handle unhandled promise rejections
   * These indicate programming errors that should be fixed
   */
  process.on('unhandledRejection', (reason, promise) => {
    console.error('UNHANDLED REJECTION! Shutting down...');
    console.error('Promise:', promise);
    console.error('Reason:', reason);
    process.exit(1);
  });
};

// Start the server
startServer();
