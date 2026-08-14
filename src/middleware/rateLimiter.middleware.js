/**
 * Rate Limiting Middleware
 * Prevents abuse by limiting the number of requests from a single IP
 */

import rateLimit from 'express-rate-limit';
import { RateLimitError } from '../constant/errors.js';
import { ERROR_MESSAGES } from '../constant/appConstants.js';

/**
 * Rate limiter configuration
 * Limits requests per IP address within a time window
 */
export const rateLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 minutes default
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '10', 10), // Limit each IP to 10 requests per windowMs
  message: ERROR_MESSAGES.RATE_LIMIT_EXCEEDED,
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  
  // Custom handler to throw our custom error
  handler: (req, res, next) => {
    throw new RateLimitError(ERROR_MESSAGES.RATE_LIMIT_EXCEEDED, {
      retryAfter: req.rateLimit.resetTime,
    });
  },
  
  // Skip rate limiting for successful requests
  // This way, only failed attempts count towards the limit
  skipSuccessfulRequests: false,
  
  // Skip rate limiting for failed requests
  skipFailedRequests: false,
});
