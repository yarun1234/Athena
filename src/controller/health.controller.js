/**
 * Health Controller
 * Handles health check and status endpoints
 */

import { sendSuccessResponse } from '../utils/response.util.js';
import { HTTP_STATUS } from '../constant/appConstants.js';

/**
 * GET /api/health
 * Health check endpoint to verify the service is running
 * 
 * Response:
 * - 200: Service is healthy
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export const healthCheck = async (req, res) => {
  const healthData = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
  };

  sendSuccessResponse(
    res,
    healthData,
    'Service is running',
    HTTP_STATUS.OK
  );
};

/**
 * GET /api/status
 * Detailed status endpoint with configuration info
 * 
 * Response:
 * - 200: Status information
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export const getStatus = async (req, res) => {
  const statusData = {
    service: 'AI Creator Website Designer',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    configuration: {
      youtubeApiConfigured: !!process.env.YOUTUBE_API_KEY,
      openaiApiConfigured: !!process.env.OPENAI_API_KEY,
      maxVideosAnalyzed: process.env.MAX_VIDEOS_TO_ANALYZE || '10',
      maxThumbnailsAnalyzed: process.env.MAX_THUMBNAILS_TO_ANALYZE || '5',
    },
  };

  sendSuccessResponse(
    res,
    statusData,
    'Status retrieved successfully',
    HTTP_STATUS.OK
  );
};
