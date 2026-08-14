/**
 * Design Controller
 * Handles HTTP requests for design generation
 * Thin controller layer - business logic is in services
 */

import { getChannelData, extractThumbnailUrls } from '../services/youtube.service.js';
import { generateDesignProposal } from '../services/design.service.js';
import { sendSuccessResponse } from '../utils/response.util.js';
import { HTTP_STATUS, RESPONSE_MESSAGES } from '../constant/appConstants.js';

/**
 * POST /api/design/generate
 * Generates a website design proposal for a YouTube channel
 * 
 * Request body (validated by Joi middleware):
 * - channelUrl: string (required) - YouTube channel URL
 * - includeColorAnalysis: boolean (optional, default: true)
 * 
 * Response:
 * - 200: Design proposal generated successfully
 * - 400: Invalid request (validation error, invalid URL)
 * - 404: Channel not found
 * - 422: Insufficient channel data
 * - 500: Internal server error (YouTube API or AI service failure)
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export const generateDesign = async (req, res) => {
  // Request body is already validated by Joi middleware
  const { channelUrl, includeColorAnalysis } = req.body;

  // Step 1: Fetch YouTube channel data
  const channelData = await getChannelData(channelUrl);

  // Step 2: Extract thumbnail URLs for color analysis (if enabled)
  const thumbnailUrls = includeColorAnalysis 
    ? extractThumbnailUrls(channelData)
    : [];

  // Step 3: Generate design proposal using AI
  const designProposal = await generateDesignProposal(channelData, thumbnailUrls);

  // Step 4: Send successful response
  sendSuccessResponse(
    res,
    {
      design: designProposal,
      channel: {
        id: channelData.channel.id,
        title: channelData.channel.title,
        url: `https://www.youtube.com/channel/${channelData.channel.id}`,
      },
    },
    RESPONSE_MESSAGES.SUCCESS,
    HTTP_STATUS.OK
  );
};

/**
 * POST /api/design/analyze-channel
 * Analyzes a YouTube channel without generating a design
 * Useful for debugging or getting raw channel data
 * 
 * Request body (validated by Joi middleware):
 * - channelUrl: string (required) - YouTube channel URL
 * 
 * Response:
 * - 200: Channel data retrieved successfully
 * - 400: Invalid request
 * - 404: Channel not found
 * - 500: YouTube API error
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export const analyzeChannel = async (req, res) => {
  const { channelUrl } = req.body;

  // Fetch YouTube channel data
  const channelData = await getChannelData(channelUrl);

  // Extract thumbnail URLs
  const thumbnailUrls = extractThumbnailUrls(channelData);

  // Send channel analysis data
  sendSuccessResponse(
    res,
    {
      channel: channelData.channel,
      videos: channelData.videos,
      thumbnails: thumbnailUrls,
    },
    RESPONSE_MESSAGES.CHANNEL_ANALYZED,
    HTTP_STATUS.OK
  );
};
