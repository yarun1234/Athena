/**
 * AI Design Service
 * Uses OpenAI GPT to generate personalized website design proposals
 * based on YouTube channel analysis
 */

import OpenAI from 'openai';
import { AI_CONFIG, ERROR_MESSAGES } from '../constant/appConstants.js';
import { AIServiceError } from '../constant/errors.js';
import { rgbToHex, generateColorPalette } from '../utils/color.util.js';

/**
 * OpenAI client configuration
 */
let openaiClient;

/**
 * Initializes OpenAI client
 * @throws {AIServiceError} If API key is missing
 */
const initializeOpenAI = () => {
  if (!process.env.OPENAI_API_KEY) {
    throw new AIServiceError(ERROR_MESSAGES.MISSING_API_KEY, {
      service: 'OpenAI',
    });
  }

  if (!openaiClient) {
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  return openaiClient;
};

/**
 * Analyzes channel data and provides color recommendations
 * NOTE: Actual color extraction from images is disabled (requires native dependencies)
 * Instead, we provide default colors and let the AI choose based on channel theme
 * @param {Object} channelData - YouTube channel data
 * @param {Array<string>} thumbnailUrls - Array of thumbnail URLs (informational only)
 * @returns {Promise<Object>} Color analysis results
 */
const analyzeChannelColors = async (channelData, thumbnailUrls) => {
  // Color extraction from thumbnails disabled to avoid native dependency issues
  // The AI will choose appropriate colors based on channel theme and content
  console.log(`Color analysis using default palette (${thumbnailUrls.length} thumbnails available but extraction disabled)`);
  
  return {
    primary: '#2563EB', // Default blue
    secondary: '#7C3AED', // Default purple
    brightness: 'medium',
    colors: [],
    note: 'Colors will be determined by AI based on channel theme and content',
  };
};

/**
 * Builds the AI prompt for design generation
 * @param {Object} channelData - YouTube channel data
 * @param {Object} colorAnalysis - Color analysis results
 * @returns {string} Formatted prompt for OpenAI
 */
const buildDesignPrompt = (channelData, colorAnalysis) => {
  const { channel, videos } = channelData;

  // Extract video titles for context
  const videoTitles = videos.slice(0, 5).map((v) => v.title).join('\n- ');

  // Build comprehensive prompt with improved structure and guidance
  const prompt = `You are a senior web designer creating a website design proposal for a YouTube content creator. Analyze the channel data below and generate a comprehensive, professional design proposal.

═══════════════════════════════════════════════════════
CHANNEL DATA
═══════════════════════════════════════════════════════

📺 CHANNEL: ${channel.title}
👥 SUBSCRIBERS: ${channel.statistics.subscriberCount}
🎬 VIDEOS: ${channel.statistics.videoCount}

📝 DESCRIPTION:
${channel.description || 'No description provided'}

🔑 KEYWORDS: ${channel.branding.keywords || 'None'}

📹 RECENT VIDEO TITLES:
- ${videoTitles}

🎨 COLOR REFERENCE:
- Suggested Primary: ${colorAnalysis.primary}
- Suggested Secondary: ${colorAnalysis.secondary}
(You may adjust these for better web accessibility and aesthetics)

═══════════════════════════════════════════════════════
DESIGN TASK
═══════════════════════════════════════════════════════

Create a website design that:
✓ Reflects the creator's brand identity and content style
✓ Appeals to their target audience demographic
✓ Prioritizes user experience and modern web design principles
✓ Ensures WCAG 2.1 AA accessibility standards (contrast ratios)
✓ Works responsively across desktop, tablet, and mobile
✓ Encourages visitor engagement and channel subscriptions

═══════════════════════════════════════════════════════
OUTPUT FORMAT
═══════════════════════════════════════════════════════

Return ONLY a valid JSON object (no markdown, no explanations outside JSON):

{
  "theme": "<select ONE: Gaming | Tech | Lifestyle | Education | Entertainment | Business | Music | Vlog | Cooking | Fitness | Beauty | Travel | News | Comedy | Review>",
  
  "colors": {
    "primary": "#RRGGBB",
    "secondary": "#RRGGBB",
    "accent": "#RRGGBB",
    "text": {
      "primary": "#RRGGBB",
      "secondary": "#RRGGBB"
    },
    "background": "#RRGGBB"
  },
  
  "typography": {
    "headingFont": "<Google Font name or web-safe font>",
    "bodyFont": "<Google Font name or web-safe font>",
    "fontPairRationale": "<2-3 sentences explaining the pairing choice and how it reflects the brand>"
  },
  
  "homepage": {
    "sections": [
      {
        "name": "<Section name>",
        "purpose": "<User experience goal>",
        "content": "<Specific content elements>"
      }
    ]
  },
  
  "navigation": {
    "menuItems": ["<item1>", "<item2>", "<item3>", "<item4>", "<item5>", "<item6>"],
    "style": "<horizontal | sticky-top | hamburger-mobile>",
    "position": "top"
  },
  
  "callToAction": {
    "primary": "<Main CTA text>",
    "secondary": "<Secondary CTA text>",
    "placement": "<Specific placement strategy>"
  },
  
  "designRationale": "<3-4 sentences explaining: 1) Why this design suits the content type, 2) How it appeals to the target audience, 3) What design principles make it effective, 4) How it differentiates from competitors>"
}

═══════════════════════════════════════════════════════
REQUIREMENTS & CONSTRAINTS
═══════════════════════════════════════════════════════

COLORS:
✓ All colors must be valid 6-digit HEX codes with #
✓ Ensure text/background contrast ratio ≥ 4.5:1 (WCAG AA)
✓ Primary color should be bold and memorable
✓ Accent color for CTAs must stand out (high contrast)
✓ Consider color psychology for the content niche

TYPOGRAPHY:
✓ Heading font: Display/sans-serif for impact
✓ Body font: Highly readable sans-serif (16px+ equivalent)
✓ Pair must work at different weights and sizes
✓ Prefer Google Fonts for consistency

HOMEPAGE SECTIONS:
✓ Must include 4-6 sections minimum
✓ Required: Hero, Latest Content, About/Bio, Subscribe/CTA
✓ Order sections by conversion funnel logic
✓ Each section must have clear user value

NAVIGATION:
✓ 5-8 menu items (avoid clutter)
✓ Clear, action-oriented labels
✓ Logical information architecture
✓ Include: Home, Videos/Content, About, Contact

DESIGN RATIONALE:
✓ Be specific to THIS channel's unique value
✓ Reference the actual content themes you observe
✓ Explain design decisions with UX principles
✓ Connect design to audience expectations

═══════════════════════════════════════════════════════

Generate the design now. Return ONLY the JSON object, no other text.`;

  return prompt;
};

/**
 * Parses and validates the AI response
 * @param {string} aiResponse - Raw response from OpenAI
 * @returns {Object} Parsed and validated design proposal
 * @throws {AIServiceError} If response is invalid
 */
const parseAIResponse = (aiResponse) => {
  try {
    // Extract JSON from response (handles cases where AI adds markdown formatting)
    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in AI response');
    }

    const designProposal = JSON.parse(jsonMatch[0]);

    // Validate required fields
    const requiredFields = [
      'theme',
      'colors',
      'typography',
      'homepage',
      'navigation',
      'callToAction',
      'designRationale',
    ];

    for (const field of requiredFields) {
      if (!designProposal[field]) {
        throw new Error(`Missing required field: ${field}`);
      }
    }

    return designProposal;
  } catch (error) {
    throw new AIServiceError('Failed to parse AI response', {
      error: error.message,
      response: aiResponse.substring(0, 500), // Include partial response for debugging
    });
  }
};

/**
 * Main service function: Generates website design proposal
 * @param {Object} channelData - YouTube channel data
 * @param {Array<string>} thumbnailUrls - Array of thumbnail URLs for color analysis
 * @returns {Promise<Object>} Complete design proposal
 * @throws {AIServiceError} If design generation fails
 */
export const generateDesignProposal = async (channelData, thumbnailUrls) => {
  try {
    const client = initializeOpenAI();

    // Analyze colors from channel branding
    const colorAnalysis = await analyzeChannelColors(channelData, thumbnailUrls);

    // Build the prompt
    const prompt = buildDesignPrompt(channelData, colorAnalysis);

    // Call OpenAI API
    const completion = await client.chat.completions.create({
      model: AI_CONFIG.MODEL,
      messages: [
        {
          role: 'system',
          content: AI_CONFIG.SYSTEM_ROLE,
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: AI_CONFIG.TEMPERATURE,
      max_tokens: AI_CONFIG.MAX_TOKENS,
    });

    const aiResponse = completion.choices[0]?.message?.content;

    if (!aiResponse) {
      throw new AIServiceError('No response from AI service');
    }

    // Parse and validate the response
    const designProposal = parseAIResponse(aiResponse);

    // Add metadata about the generation
    return {
      ...designProposal,
      metadata: {
        generatedAt: new Date().toISOString(),
        channelId: channelData.channel.id,
        channelName: channelData.channel.title,
        aiModel: AI_CONFIG.MODEL,
        colorAnalysis: {
          extractedColors: colorAnalysis.colors,
          dominantColor: colorAnalysis.primary,
        },
      },
    };
  } catch (error) {
    // If it's already an AIServiceError, rethrow it
    if (error instanceof AIServiceError) {
      throw error;
    }

    // Handle OpenAI specific errors
    if (error.response) {
      throw new AIServiceError('OpenAI API error', {
        status: error.response.status,
        message: error.response.data?.error?.message || error.message,
      });
    }

    // Handle other errors
    throw new AIServiceError(ERROR_MESSAGES.AI_SERVICE_ERROR, {
      originalError: error.message,
    });
  }
};

/**
 * Validates that the design proposal meets quality standards
 * This can be used as a post-processing step
 * @param {Object} designProposal - Generated design proposal
 * @returns {boolean} True if valid, false otherwise
 */
export const validateDesignProposal = (designProposal) => {
  // Check that colors are valid HEX codes
  const hexRegex = /^#[0-9A-F]{6}$/i;
  
  if (!hexRegex.test(designProposal.colors?.primary)) return false;
  if (!hexRegex.test(designProposal.colors?.secondary)) return false;
  if (!hexRegex.test(designProposal.colors?.accent)) return false;

  // Check that homepage has sections
  if (!Array.isArray(designProposal.homepage?.sections) || 
      designProposal.homepage.sections.length < 4) return false;

  // Check that navigation has menu items
  if (!Array.isArray(designProposal.navigation?.menuItems) || 
      designProposal.navigation.menuItems.length < 5) return false;

  return true;
};
