/**
 * Health Routes
 * Defines health check and status endpoints
 */

import express from 'express';
import { healthCheck, getStatus } from '../controller/health.controller.js';
import { asyncHandler } from '../middleware/errorHandler.middleware.js';

const router = express.Router();

/**
 * GET /api/health
 * Simple health check endpoint
 */
router.get('/health', asyncHandler(healthCheck));

/**
 * GET /api/status
 * Detailed status endpoint with configuration info
 */
router.get('/status', asyncHandler(getStatus));

export default router;
