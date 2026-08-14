/**
 * Centralized Error Handling Middleware
 * Catches all errors thrown in the application and formats them consistently
 * This should be the last middleware in the Express app
 */

import { AppError } from '../constant/errors.js';
import { HTTP_STATUS, ERROR_CODES, RESPONSE_STRUCTURE } from '../constant/appConstants.js';

/**
 * Determines if the error is an operational error (known and handled)
 * @param {Error} error - The error object
 * @returns {boolean} True if operational, false otherwise
 */
const isOperationalError = (error) => {
  return error instanceof AppError && error.isOperational;
};

/**
 * Formats error response based on error type
 * @param {Error} error - The error object
 * @returns {Object} Formatted error response
 */
const formatErrorResponse = (error) => {
  // For known operational errors, use their properties
  if (isOperationalError(error)) {
    return {
      success: false,
      error: {
        code: error.errorCode,
        message: error.message,
        ...(error.details && { details: error.details }),
      },
    };
  }

  // For unknown errors, return generic error message
  // In production, we don't want to expose internal error details
  return {
    success: false,
    error: {
      code: ERROR_CODES.INTERNAL_ERROR,
      message:
        process.env.NODE_ENV === 'production'
          ? 'An unexpected error occurred'
          : error.message,
      ...(process.env.NODE_ENV !== 'production' && {
        stack: error.stack,
      }),
    },
  };
};

/**
 * Central error handling middleware
 * Catches all errors and sends appropriate responses
 */
export const errorHandler = (err, req, res, next) => {
  // Log error details for monitoring and debugging
  // In production, this should integrate with a logging service (e.g., Winston, Sentry)
  console.error('Error occurred:', {
    name: err.name,
    message: err.message,
    code: err.errorCode || 'UNKNOWN',
    path: req.path,
    method: req.method,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });

  // Determine status code
  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;

  // Format and send error response
  const errorResponse = formatErrorResponse(err);

  res.status(statusCode).json(errorResponse);
};

/**
 * Async handler wrapper to catch errors in async route handlers
 * Eliminates the need for try-catch in every async controller
 * @param {Function} fn - Async function to wrap
 * @returns {Function} Express middleware function
 */
export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * 404 Not Found handler
 * Should be placed after all valid routes
 */
export const notFoundHandler = (req, res, next) => {
  const error = new AppError(
    `Route ${req.originalUrl} not found`,
    HTTP_STATUS.NOT_FOUND,
    ERROR_CODES.NOT_FOUND
  );
  next(error);
};
