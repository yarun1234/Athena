/**
 * Color Extraction and Analysis Utilities
 * Provides color analysis and palette generation
 * 
 * NOTE: Color extraction from images has been disabled to avoid native dependency issues on Windows.
 * The system will use default color palettes and let the AI choose appropriate colors based on channel context.
 */

/**
 * Extracts dominant color from an image URL
 * NOTE: This is a stub implementation - native color extraction removed to avoid Windows build tools requirement
 * @param {string} imageUrl - URL of the image
 * @returns {Promise<Object>} RGB color object
 */
export const extractDominantColor = async (imageUrl) => {
  // Color extraction disabled - would require canvas/sharp which need Visual Studio on Windows
  // Return null to trigger fallback to default colors
  console.log(`Color extraction skipped for ${imageUrl} (native dependencies not available)`);
  return null;
};

/**
 * Extracts dominant colors from multiple image URLs
 * @param {Array<string>} imageUrls - Array of image URLs
 * @param {number} limit - Maximum number of images to process
 * @returns {Promise<Array<Object>>} Array of RGB color objects
 */
export const extractColorsFromImages = async (imageUrls, limit = 5) => {
  const urlsToProcess = imageUrls.slice(0, limit);
  
  const colorPromises = urlsToProcess.map((url) => extractDominantColor(url));
  const colors = await Promise.allSettled(colorPromises);
  
  // Filter out failed extractions and return only successful ones
  return colors
    .filter((result) => result.status === 'fulfilled' && result.value !== null)
    .map((result) => result.value);
};

/**
 * Converts RGB to HEX color format
 * @param {Object} rgb - RGB color object {r, g, b}
 * @returns {string} HEX color string (e.g., "#FF5733")
 */
export const rgbToHex = (rgb) => {
  const { r, g, b } = rgb;
  const toHex = (value) => {
    const hex = Math.round(value).toString(16).padStart(2, '0');
    return hex.toUpperCase();
  };
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

/**
 * Calculates the relative luminance of a color
 * Used to determine if a color is light or dark
 * @param {Object} rgb - RGB color object {r, g, b}
 * @returns {number} Luminance value (0-1)
 */
export const calculateLuminance = (rgb) => {
  // Convert RGB values to sRGB
  const { r, g, b } = rgb;
  const [rs, gs, bs] = [r, g, b].map((val) => {
    const v = val / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  
  // Calculate relative luminance
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

/**
 * Determines if a color is light or dark
 * @param {Object} rgb - RGB color object {r, g, b}
 * @returns {string} "light" or "dark"
 */
export const getColorBrightness = (rgb) => {
  const luminance = calculateLuminance(rgb);
  return luminance > 0.5 ? 'light' : 'dark';
};

/**
 * Generates a complementary color palette from a base color
 * @param {Object} baseRgb - Base RGB color object {r, g, b}
 * @returns {Object} Color palette with primary, secondary, and accent colors
 */
export const generateColorPalette = (baseRgb) => {
  const primaryHex = rgbToHex(baseRgb);
  const brightness = getColorBrightness(baseRgb);
  
  // Generate secondary color (lighter or darker version)
  const factor = brightness === 'dark' ? 1.5 : 0.6;
  const secondaryRgb = {
    r: Math.min(255, baseRgb.r * factor),
    g: Math.min(255, baseRgb.g * factor),
    b: Math.min(255, baseRgb.b * factor),
  };
  
  return {
    primary: primaryHex,
    secondary: rgbToHex(secondaryRgb),
    brightness,
  };
};
