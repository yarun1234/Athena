/**
 * Joi Validation Schemas
 * Defines validation rules for API requests
 */

import Joi from 'joi';

/**
 * Schema for generating design proposal
 * Validates the request body for POST /api/design/generate
 */
export const generateDesignSchema = Joi.object({
  channelUrl: Joi.string()
    .uri()
    .pattern(/youtube\.com/)
    .required()
    .messages({
      'string.base': 'Channel URL must be a string',
      'string.uri': 'Channel URL must be a valid URL',
      'string.pattern.base': 'URL must be a YouTube channel URL',
      'any.required': 'Channel URL is required',
    }),
  
  includeColorAnalysis: Joi.boolean()
    .optional()
    .default(true)
    .messages({
      'boolean.base': 'includeColorAnalysis must be a boolean',
    }),
}).options({
  stripUnknown: true,
});

/**
 * Schema for health check endpoint
 * No body validation needed, but provided for consistency
 */
export const healthCheckSchema = Joi.object({}).optional();
