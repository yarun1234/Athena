/**
 * Custom Error Classes
 * These provide semantic meaning to errors and help with centralized error handling
 */

import { HTTP_STATUS, ERROR_CODES } from './appConstants.js';

/**
 * Base Application Error
 * All custom errors extend this class
 */
export class AppError extends Error {
  constructor(message, statusCode, errorCode, details = null) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.details = details;
    this.isOperational = true; // Indicates this is a known, handleable error

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Validation Error
 * Thrown when request validation fails (Joi validation)
 */
export class ValidationError extends AppError {
  constructor(message, details = null) {
    super(
      message,
      HTTP_STATUS.BAD_REQUEST,
      ERROR_CODES.VALIDATION_ERROR,
      details
    );
  }
}

/**
 * YouTube API Error
 * Thrown when YouTube Data API requests fail
 */
export class YouTubeAPIError extends AppError {
  constructor(message, details = null) {
    super(
      message,
      HTTP_STATUS.BAD_REQUEST,
      ERROR_CODES.YOUTUBE_API_ERROR,
      details
    );
  }
}

/**
 * Channel Not Found Error
 * Thrown when the requested YouTube channel doesn't exist or is inaccessible
 */
export class ChannelNotFoundError extends AppError {
  constructor(message, details = null) {
    super(
      message,
      HTTP_STATUS.NOT_FOUND,
      ERROR_CODES.CHANNEL_NOT_FOUND,
      details
    );
  }
}

/**
 * Insufficient Data Error
 * Thrown when a channel doesn't have enough data to generate a design
 */
export class InsufficientDataError extends AppError {
  constructor(message, details = null) {
    super(
      message,
      HTTP_STATUS.UNPROCESSABLE_ENTITY,
      ERROR_CODES.INSUFFICIENT_DATA,
      details
    );
  }
}

/**
 * AI Service Error
 * Thrown when OpenAI API or design generation fails
 */
export class AIServiceError extends AppError {
  constructor(message, details = null) {
    super(
      message,
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      ERROR_CODES.AI_SERVICE_ERROR,
      details
    );
  }
}

/**
 * Rate Limit Error
 * Thrown when rate limiting is exceeded
 */
export class RateLimitError extends AppError {
  constructor(message, details = null) {
    super(
      message,
      HTTP_STATUS.TOO_MANY_REQUESTS,
      ERROR_CODES.RATE_LIMIT_EXCEEDED,
      details
    );
  }
}
