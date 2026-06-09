import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions (iPhone 11 Pro)
const baseWidth = 375;
const baseHeight = 812;

/**
 * Scales a value based on screen width
 */
export const scaleWidth = (size: number): number => {
  return (SCREEN_WIDTH / baseWidth) * size;
};

/**
 * Scales a value based on screen height
 */
export const scaleHeight = (size: number): number => {
  return (SCREEN_HEIGHT / baseHeight) * size;
};

/**
 * Scales font size with PixelRatio for better text rendering
 */
export const scaleFontSize = (size: number): number => {
  const newSize = scaleWidth(size);
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

/**
 * Moderately scales a value (less aggressive than scaleWidth)
 */
export const moderateScale = (size: number, factor: number = 0.5): number => {
  return size + (scaleWidth(size) - size) * factor;
};

/**
 * Responsive breakpoints
 */
export const breakpoints = {
  small: 320,
  medium: 375,
  large: 414,
  tablet: 768,
  desktop: 1024,
};

/**
 * Check if device is a tablet
 */
export const isTablet = (): boolean => {
  return SCREEN_WIDTH >= breakpoints.tablet;
};

/**
 * Check if device is in landscape mode
 */
export const isLandscape = (): boolean => {
  return SCREEN_WIDTH > SCREEN_HEIGHT;
};

/**
 * Get responsive value based on screen size
 */
export const getResponsiveValue = <T,>(
  small: T,
  medium: T,
  large: T,
  tablet?: T
): T => {
  if (tablet && isTablet()) return tablet;
  if (SCREEN_WIDTH >= breakpoints.large) return large;
  if (SCREEN_WIDTH >= breakpoints.medium) return medium;
  return small;
};

export const dimensions = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
};

// Made with Bob
