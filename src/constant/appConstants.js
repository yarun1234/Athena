/**
 * Application-wide constant values
 * Contains configuration keys, enums, and hardcoded values used across the application
 */

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

export const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  YOUTUBE_API_ERROR: 'YOUTUBE_API_ERROR',
  AI_SERVICE_ERROR: 'AI_SERVICE_ERROR',
  CHANNEL_NOT_FOUND: 'CHANNEL_NOT_FOUND',
  INSUFFICIENT_DATA: 'INSUFFICIENT_DATA',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
};

export const ERROR_MESSAGES = {
  VALIDATION_ERROR: 'Request validation failed',
  YOUTUBE_API_ERROR: 'Failed to fetch YouTube channel data',
  AI_SERVICE_ERROR: 'Failed to generate design proposal',
  CHANNEL_NOT_FOUND: 'YouTube channel not found or is private',
  INSUFFICIENT_DATA: 'Channel does not have enough public data to generate a design',
  RATE_LIMIT_EXCEEDED: 'Too many requests. Please try again later',
  INTERNAL_ERROR: 'An unexpected error occurred',
  INVALID_CHANNEL_URL: 'Invalid YouTube channel URL format',
  MISSING_API_KEY: 'Required API key is not configured',
};

export const YOUTUBE_CONFIG = {
  BASE_URL: 'https://www.googleapis.com/youtube/v3',
  CHANNEL_PARTS: 'snippet,brandingSettings,statistics',
  VIDEO_PARTS: 'snippet,statistics',
  MAX_RESULTS_VIDEOS: parseInt(process.env.MAX_VIDEOS_TO_ANALYZE || '10', 10),
  MAX_THUMBNAILS: parseInt(process.env.MAX_THUMBNAILS_TO_ANALYZE || '5', 10),
  CHANNEL_URL_PATTERNS: {
    // Matches: youtube.com/channel/UCxxxxx or youtube.com/c/ChannelName or youtube.com/@handle
    REGEX: /(?:https?:\/\/)?(?:www\.)?youtube\.com\/(?:channel\/|c\/|@|user\/)([a-zA-Z0-9_-]+)/,
    HANDLE_PREFIX: '@',
  },
};

export const DESIGN_THEMES = {
  GAMING: 'Gaming',
  TECH: 'Tech',
  LIFESTYLE: 'Lifestyle',
  EDUCATION: 'Education',
  ENTERTAINMENT: 'Entertainment',
  BUSINESS: 'Business',
  MUSIC: 'Music',
  VLOG: 'Vlog',
  COOKING: 'Cooking',
  FITNESS: 'Fitness',
  BEAUTY: 'Beauty',
  TRAVEL: 'Travel',
  NEWS: 'News',
  COMEDY: 'Comedy',
  REVIEW: 'Review',
};

export const AI_CONFIG = {
  MODEL: process.env.OPENAI_MODEL || 'gpt-4o-mini', // Default to gpt-4o-mini (fast, reliable, affordable)
  TEMPERATURE: 0.7,
  MAX_TOKENS: 2000,
  SYSTEM_ROLE: 'You are an expert web designer specializing in creating personalized website designs for content creators.',
};

export const RESPONSE_MESSAGES = {
  SUCCESS: 'Design proposal generated successfully',
  CHANNEL_ANALYZED: 'YouTube channel analyzed successfully',
};

/**
 * Standard structure for API responses
 */
export const RESPONSE_STRUCTURE = {
  SUCCESS: {
    success: true,
    data: null,
    message: null,
  },
  ERROR: {
    success: false,
    error: {
      code: null,
      message: null,
      details: null,
    },
  },
};
