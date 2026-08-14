/**
 * Generic Joi Validation Middleware
 * Validates incoming requests against provided Joi schemas
 * This middleware should be applied at the router level before controllers
 */

import { ValidationError } from '../constant/errors.js';
import { ERROR_MESSAGES } from '../constant/appConstants.js';

/**
 * Creates a validation middleware for the specified schema and target
 * @param {Object} schema - Joi schema object
 * @param {string} target - Target to validate ('body', 'params', 'query')
 * @returns {Function} Express middleware function
 */
export const validateRequest = (schema, target = 'body') => {
  return (req, res, next) => {
    const dataToValidate = req[target];

    // Validate the target data against the schema
    const { error, value } = schema.validate(dataToValidate, {
      abortEarly: false, // Collect all errors, not just the first one
      stripUnknown: true, // Remove unknown keys from the validated data
      convert: true, // Attempt to cast values to the required type
    });

    if (error) {
      // Extract detailed error information from Joi
      const details = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
        type: detail.type,
      }));

      throw new ValidationError(ERROR_MESSAGES.VALIDATION_ERROR, details);
    }

    // Replace the request data with the validated and sanitized value
    // This ensures only validated data reaches the controller
    req[target] = value;

    next();
  };
};

/**
 * Middleware to validate request body
 * @param {Object} schema - Joi schema object
 * @returns {Function} Express middleware function
 */
export const validateBody = (schema) => validateRequest(schema, 'body');

/**
 * Middleware to validate URL parameters
 * @param {Object} schema - Joi schema object
 * @returns {Function} Express middleware function
 */
export const validateParams = (schema) => validateRequest(schema, 'params');

/**
 * Middleware to validate query parameters
 * @param {Object} schema - Joi schema object
 * @returns {Function} Express middleware function
 */
export const validateQuery = (schema) => validateRequest(schema, 'query');
