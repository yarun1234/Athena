/**
 * YouTube URL Utility Functions
 * Handles parsing and validation of YouTube channel URLs
 */

import { YOUTUBE_CONFIG, ERROR_MESSAGES } from '../constant/appConstants.js';
import { ValidationError } from '../constant/errors.js';

/**
 * Extracts channel ID or handle from YouTube URL
 * Supports multiple URL formats:
 * - youtube.com/channel/UCxxxxxx
 * - youtube.com/c/ChannelName
 * - youtube.com/@handle
 * - youtube.com/user/username
 * 
 * @param {string} url - YouTube channel URL
 * @returns {Object} Object containing channelId/handle and type
 * @throws {ValidationError} If URL format is invalid
 */
export const parseYouTubeChannelUrl = (url) => {
  const trimmedUrl = url.trim();
  
  // Match against the regex pattern
  const match = trimmedUrl.match(YOUTUBE_CONFIG.CHANNEL_URL_PATTERNS.REGEX);
  
  if (!match || !match[1]) {
    throw new ValidationError(ERROR_MESSAGES.INVALID_CHANNEL_URL, {
      providedUrl: url,
      expectedFormats: [
        'https://www.youtube.com/channel/UCxxxxxx',
        'https://www.youtube.com/@handle',
        'https://www.youtube.com/c/ChannelName',
        'https://www.youtube.com/user/username',
      ],
    });
  }

  const identifier = match[1];
  
  // Determine if it's a channel ID (starts with UC) or a custom identifier
  const isChannelId = identifier.startsWith('UC') && identifier.length === 24;
  
  return {
    identifier,
    type: isChannelId ? 'channelId' : 'customUrl',
  };
};

/**
 * Validates if a string looks like a valid YouTube URL
 * @param {string} url - URL to validate
 * @returns {boolean} True if valid format, false otherwise
 */
export const isValidYouTubeUrl = (url) => {
  try {
    parseYouTubeChannelUrl(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Normalizes a YouTube URL to a standard format
 * @param {string} url - YouTube URL
 * @returns {string} Normalized URL
 */
export const normalizeYouTubeUrl = (url) => {
  const { identifier, type } = parseYouTubeChannelUrl(url);
  
  if (type === 'channelId') {
    return `https://www.youtube.com/channel/${identifier}`;
  }
  
  return `https://www.youtube.com/@${identifier}`;
};
