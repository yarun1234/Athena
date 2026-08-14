/**
 * YouTube Service
 * Handles all interactions with YouTube Data API v3
 * Retrieves channel information, videos, and branding data
 */

import axios from 'axios';
import {
  YOUTUBE_CONFIG,
  ERROR_MESSAGES,
} from '../constant/appConstants.js';
import {
  YouTubeAPIError,
  ChannelNotFoundError,
  InsufficientDataError,
} from '../constant/errors.js';
import { parseYouTubeChannelUrl } from '../utils/youtube.util.js';

/**
 * YouTube API client configuration
 */
const youtubeClient = axios.create({
  baseURL: YOUTUBE_CONFIG.BASE_URL,
  timeout: 10000, // 10 second timeout to prevent hanging requests
});

/**
 * Validates that YouTube API key is configured
 * @throws {YouTubeAPIError} If API key is missing
 */
const validateApiKey = () => {
  if (!process.env.YOUTUBE_API_KEY) {
    throw new YouTubeAPIError(ERROR_MESSAGES.MISSING_API_KEY);
  }
};

/**
 * Fetches channel details by channel ID
 * @param {string} channelId - YouTube channel ID
 * @returns {Promise<Object>} Channel data
 * @throws {ChannelNotFoundError} If channel is not found
 * @throws {YouTubeAPIError} If API request fails
 */
const fetchChannelById = async (channelId) => {
  try {
    const response = await youtubeClient.get('/channels', {
      params: {
        part: YOUTUBE_CONFIG.CHANNEL_PARTS,
        id: channelId,
        key: process.env.YOUTUBE_API_KEY,
      },
    });

    if (!response.data.items || response.data.items.length === 0) {
      throw new ChannelNotFoundError(ERROR_MESSAGES.CHANNEL_NOT_FOUND, {
        channelId,
      });
    }

    return response.data.items[0];
  } catch (error) {
    if (error instanceof ChannelNotFoundError) {
      throw error;
    }

    // Handle YouTube API specific errors
    if (error.response) {
      const { status, data } = error.response;
      const errorMessage = data.error?.message || ERROR_MESSAGES.YOUTUBE_API_ERROR;
      
      // Provide specific guidance for common API errors
      let helpText = '';
      if (errorMessage.includes('blocked') || errorMessage.includes('API')) {
        helpText = ' Please ensure: 1) YouTube Data API v3 is enabled in Google Cloud Console, 2) Your API key has no restrictions blocking this method, 3) API key is valid.';
      }
      
      throw new YouTubeAPIError(
        `YouTube API error: ${errorMessage}${helpText}`,
        { 
          status, 
          apiError: data.error,
          troubleshooting: 'Visit https://console.cloud.google.com/apis/library/youtube.googleapis.com to enable YouTube Data API v3'
        }
      );
    }

    throw new YouTubeAPIError(ERROR_MESSAGES.YOUTUBE_API_ERROR, {
      originalError: error.message,
    });
  }
};

/**
 * Fetches channel details by custom URL (handle, username, or custom channel name)
 * @param {string} customUrl - Custom identifier
 * @returns {Promise<Object>} Channel data
 * @throws {ChannelNotFoundError} If channel is not found
 * @throws {YouTubeAPIError} If API request fails
 */
const fetchChannelByCustomUrl = async (customUrl) => {
  try {
    // Try forUsername first
    const response = await youtubeClient.get('/channels', {
      params: {
        part: YOUTUBE_CONFIG.CHANNEL_PARTS,
        forUsername: customUrl,
        key: process.env.YOUTUBE_API_KEY,
      },
    });

    if (response.data.items && response.data.items.length > 0) {
      return response.data.items[0];
    }

    // If forUsername fails, try forHandle (for @handle format)
    const handleResponse = await youtubeClient.get('/channels', {
      params: {
        part: YOUTUBE_CONFIG.CHANNEL_PARTS,
        forHandle: customUrl.replace('@', ''), // Remove @ if present
        key: process.env.YOUTUBE_API_KEY,
      },
    });

    if (!handleResponse.data.items || handleResponse.data.items.length === 0) {
      throw new ChannelNotFoundError(ERROR_MESSAGES.CHANNEL_NOT_FOUND, {
        customUrl,
      });
    }

    return handleResponse.data.items[0];
  } catch (error) {
    if (error instanceof ChannelNotFoundError) {
      throw error;
    }

    if (error.response) {
      const { status, data } = error.response;
      const errorMessage = data.error?.message || ERROR_MESSAGES.YOUTUBE_API_ERROR;
      
      // Provide specific guidance for common API errors
      let helpText = '';
      if (errorMessage.includes('blocked') || errorMessage.includes('API')) {
        helpText = ' Please ensure: 1) YouTube Data API v3 is enabled in Google Cloud Console, 2) Your API key has no restrictions blocking this method, 3) API key is valid.';
      }
      
      throw new YouTubeAPIError(
        `YouTube API error: ${errorMessage}${helpText}`,
        { 
          status, 
          apiError: data.error,
          troubleshooting: 'Visit https://console.cloud.google.com/apis/library/youtube.googleapis.com to enable YouTube Data API v3'
        }
      );
    }

    throw new YouTubeAPIError(ERROR_MESSAGES.YOUTUBE_API_ERROR, {
      originalError: error.message,
    });
  }
};

/**
 * Fetches recent videos from a channel
 * @param {string} channelId - YouTube channel ID
 * @param {number} maxResults - Maximum number of videos to fetch
 * @returns {Promise<Array>} Array of video data
 */
const fetchChannelVideos = async (channelId, maxResults = YOUTUBE_CONFIG.MAX_RESULTS_VIDEOS) => {
  try {
    // First, get the uploads playlist ID
    const channelResponse = await youtubeClient.get('/channels', {
      params: {
        part: 'contentDetails',
        id: channelId,
        key: process.env.YOUTUBE_API_KEY,
      },
    });

    const uploadsPlaylistId = channelResponse.data.items[0]?.contentDetails?.relatedPlaylists?.uploads;

    if (!uploadsPlaylistId) {
      return [];
    }

    // Fetch videos from the uploads playlist
    const playlistResponse = await youtubeClient.get('/playlistItems', {
      params: {
        part: 'snippet,contentDetails',
        playlistId: uploadsPlaylistId,
        maxResults,
        key: process.env.YOUTUBE_API_KEY,
      },
    });

    return playlistResponse.data.items || [];
  } catch (error) {
    // If fetching videos fails, log but don't throw
    // The system can still generate a design without video data
    console.error('Failed to fetch channel videos:', error.message);
    return [];
  }
};

/**
 * Main service function: Retrieves comprehensive channel data
 * @param {string} channelUrl - YouTube channel URL
 * @returns {Promise<Object>} Complete channel analysis data
 * @throws {ValidationError} If URL format is invalid
 * @throws {ChannelNotFoundError} If channel is not found
 * @throws {InsufficientDataError} If channel lacks sufficient public data
 * @throws {YouTubeAPIError} If API requests fail
 */
export const getChannelData = async (channelUrl) => {
  validateApiKey();

  // Parse the channel URL to extract identifier
  const { identifier, type } = parseYouTubeChannelUrl(channelUrl);

  // Fetch channel data based on identifier type
  let channelData;
  if (type === 'channelId') {
    channelData = await fetchChannelById(identifier);
  } else {
    channelData = await fetchChannelByCustomUrl(identifier);
  }

  // Fetch recent videos for additional analysis
  const videos = await fetchChannelVideos(channelData.id, YOUTUBE_CONFIG.MAX_RESULTS_VIDEOS);

  // Validate that we have sufficient data to generate a design
  const hasDescription = channelData.snippet?.description && channelData.snippet.description.length > 0;
  const hasVideos = videos.length > 0;
  const hasTitle = channelData.snippet?.title;

  if (!hasTitle || (!hasDescription && !hasVideos)) {
    throw new InsufficientDataError(ERROR_MESSAGES.INSUFFICIENT_DATA, {
      channelId: channelData.id,
      hasDescription,
      hasVideos,
      videoCount: videos.length,
    });
  }

  // Extract and structure the relevant data
  return {
    channel: {
      id: channelData.id,
      title: channelData.snippet.title,
      description: channelData.snippet.description || '',
      customUrl: channelData.snippet.customUrl || '',
      publishedAt: channelData.snippet.publishedAt,
      thumbnails: channelData.snippet.thumbnails,
      country: channelData.snippet.country,
      statistics: {
        viewCount: channelData.statistics?.viewCount || '0',
        subscriberCount: channelData.statistics?.subscriberCount || '0',
        videoCount: channelData.statistics?.videoCount || '0',
      },
      branding: {
        bannerExternalUrl: channelData.brandingSettings?.image?.bannerExternalUrl,
        keywords: channelData.brandingSettings?.channel?.keywords || '',
      },
    },
    videos: videos.slice(0, YOUTUBE_CONFIG.MAX_RESULTS_VIDEOS).map((video) => ({
      title: video.snippet.title,
      description: video.snippet.description,
      publishedAt: video.snippet.publishedAt,
      thumbnails: video.snippet.thumbnails,
    })),
  };
};

/**
 * Extracts thumbnail URLs from channel data for color analysis
 * @param {Object} channelData - Channel data object
 * @returns {Array<string>} Array of thumbnail URLs
 */
export const extractThumbnailUrls = (channelData) => {
  const thumbnailUrls = [];

  // Add channel thumbnail
  if (channelData.channel.thumbnails?.high?.url) {
    thumbnailUrls.push(channelData.channel.thumbnails.high.url);
  }

  // Add video thumbnails (limited by MAX_THUMBNAILS)
  channelData.videos
    .slice(0, YOUTUBE_CONFIG.MAX_THUMBNAILS)
    .forEach((video) => {
      if (video.thumbnails?.high?.url) {
        thumbnailUrls.push(video.thumbnails.high.url);
      }
    });

  return thumbnailUrls;
};
