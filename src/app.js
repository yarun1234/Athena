/**
 * Express Application Configuration
 * Sets up Express app with all middleware and routes
 */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.middleware.js';
import { rateLimiter } from './middleware/rateLimiter.middleware.js';
import router from './router/index.js';

/**
 * Creates and configures Express application
 * @returns {Object} Configured Express app instance
 */
export const createApp = () => {
  const app = express();

  // ========================================
  // Security Middleware
  // ========================================
  
  /**
   * Helmet: Sets various HTTP headers for security
   * Protects against common vulnerabilities like XSS, clickjacking, etc.
   */
  app.use(helmet());

  /**
   * CORS: Enables Cross-Origin Resource Sharing
   * Allows the API to be accessed from different domains
   * In production, configure specific origins instead of allowing all
   */
  app.use(cors({
    origin: process.env.NODE_ENV === 'production' 
      ? process.env.ALLOWED_ORIGINS?.split(',') || []
      : '*',
    credentials: true,
  }));

  // ========================================
  // Request Parsing Middleware
  // ========================================
  
  /**
   * Parse JSON request bodies
   * Limit payload size to prevent DOS attacks
   */
  app.use(express.json({ limit: '10mb' }));

  /**
   * Parse URL-encoded request bodies
   */
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // ========================================
  // Rate Limiting
  // ========================================
  
  /**
   * Apply rate limiting to all routes
   * Prevents abuse by limiting requests per IP
   */
  app.use('/api', rateLimiter);

  // ========================================
  // Request Logging (Development only)
  // ========================================
  
  if (process.env.NODE_ENV !== 'production') {
    app.use((req, res, next) => {
      console.log(`${req.method} ${req.path}`, {
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    });
  }

  // ========================================
  // Routes
  // ========================================
  
  /**
   * Mount API routes under /api prefix
   */
  app.use('/api', router);

  /**
   * Root endpoint
   */
  app.get('/', (req, res) => {
    res.json({
      service: 'AI Creator Website Designer',
      version: '1.0.0',
      status: 'running',
      endpoints: {
        health: '/api/health',
        status: '/api/status',
        generateDesign: 'POST /api/design/generate',
        analyzeChannel: 'POST /api/design/analyze-channel',
      },
      documentation: 'See README.md for API documentation',
    });
  });

  // ========================================
  // Error Handling
  // ========================================
  
  /**
   * 404 Handler - must come after all valid routes
   * Catches requests to undefined routes
   */
  app.use(notFoundHandler);

  /**
   * Central Error Handler - must be last middleware
   * Catches all errors thrown in the application
   */
  app.use(errorHandler);

  return app;
};

export default createApp;
