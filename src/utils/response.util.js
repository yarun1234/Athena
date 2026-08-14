/**
 * Response Utility Functions
 * Standardizes API response formats across the application
 */

import { HTTP_STATUS, RESPONSE_STRUCTURE } from '../constant/appConstants.js';

/**
 * Sends a standardized success response
 * @param {Object} res - Express response object
 * @param {*} data - Data to send in response
 * @param {string} message - Success message
 * @param {number} statusCode - HTTP status code (default: 200)
 */
export const sendSuccessResponse = (
  res,
  data = null,
  message = 'Success',
  statusCode = HTTP_STATUS.OK
) => {
  const response = {
    success: true,
    message,
    data,
  };

  res.status(statusCode).json(response);
};

/**
 * Sends a standardized error response
 * This is typically called by the error handler middleware
 * @param {Object} res - Express response object
 * @param {string} code - Error code
 * @param {string} message - Error message
 * @param {*} details - Additional error details
 * @param {number} statusCode - HTTP status code
 */
export const sendErrorResponse = (
  res,
  code,
  message,
  details = null,
  statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR
) => {
  const response = {
    success: false,
    error: {
      code,
      message,
      ...(details && { details }),
    },
  };

  res.status(statusCode).json(response);
};
