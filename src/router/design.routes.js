/**
 * Design Routes
 * Defines API routes for design generation with validation middleware
 */

import express from 'express';
import { generateDesign, analyzeChannel } from '../controller/design.controller.js';
import { validateBody } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../middleware/errorHandler.middleware.js';
import { generateDesignSchema } from '../models/validation.schema.js';

const router = express.Router();

/**
 * POST /api/design/generate
 * Generate a website design proposal from YouTube channel
 * 
 * Middleware chain:
 * 1. validateBody - Validates request body using Joi schema
 * 2. asyncHandler - Wraps async controller to catch errors
 * 3. generateDesign - Controller that handles the business logic
 */
router.post(
  '/generate',
  validateBody(generateDesignSchema),
  asyncHandler(generateDesign)
);

/**
 * POST /api/design/analyze-channel
 * Analyze a YouTube channel without generating design
 * Useful for debugging and testing
 * 
 * Middleware chain:
 * 1. validateBody - Validates request body using Joi schema
 * 2. asyncHandler - Wraps async controller to catch errors
 * 3. analyzeChannel - Controller that returns channel data
 */
router.post(
  '/analyze-channel',
  validateBody(generateDesignSchema),
  asyncHandler(analyzeChannel)
);

export default router;
