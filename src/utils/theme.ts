import { scaleFontSize, moderateScale } from './responsive';

export const colors = {
  // Modern gradient-friendly primary colors
  primary: '#6366F1', // Indigo - modern, professional
  primaryDark: '#4F46E5',
  primaryLight: '#818CF8',
  primaryGradientStart: '#6366F1',
  primaryGradientEnd: '#8B5CF6', // Purple accent
  
  // Vibrant secondary colors
  secondary: '#F59E0B', // Amber - warm, inviting
  secondaryDark: '#D97706',
  secondaryLight: '#FBBF24',
  
  // Modern neutral backgrounds
  background: '#F9FAFB', // Soft gray background
  surface: '#FFFFFF',
  card: '#FFFFFF',
  cardHover: '#F3F4F6',
  
  // Text hierarchy
  text: '#111827', // Near black for better readability
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  
  // Borders and dividers
  border: '#E5E7EB',
  divider: '#F3F4F6',
  
  // Status colors
  success: '#10B981', // Emerald
  warning: '#F59E0B', // Amber
  error: '#EF4444', // Red
  info: '#3B82F6', // Blue
  
  // Special purpose
  rating: '#FBBF24', // Gold
  discount: '#EF4444',
  badge: '#8B5CF6', // Purple
  
  // Base colors
  white: '#FFFFFF',
  black: '#000000',
  
  // Overlays and shadows
  overlay: 'rgba(0, 0, 0, 0.5)',
  shadowLight: 'rgba(99, 102, 241, 0.1)',
  shadowMedium: 'rgba(99, 102, 241, 0.15)',
  shadowDark: 'rgba(0, 0, 0, 0.1)',
};

export const spacing = {
  xs: moderateScale(4),
  sm: moderateScale(8),
  md: moderateScale(16),
  lg: moderateScale(24),
  xl: moderateScale(32),
  xxl: moderateScale(48),
};

export const typography = {
  h1: {
    fontSize: scaleFontSize(32),
    fontWeight: '700' as const,
    lineHeight: scaleFontSize(40),
  },
  h2: {
    fontSize: scaleFontSize(28),
    fontWeight: '700' as const,
    lineHeight: scaleFontSize(36),
  },
  h3: {
    fontSize: scaleFontSize(24),
    fontWeight: '600' as const,
    lineHeight: scaleFontSize(32),
  },
  h4: {
    fontSize: scaleFontSize(20),
    fontWeight: '600' as const,
    lineHeight: scaleFontSize(28),
  },
  h5: {
    fontSize: scaleFontSize(18),
    fontWeight: '600' as const,
    lineHeight: scaleFontSize(24),
  },
  h6: {
    fontSize: scaleFontSize(16),
    fontWeight: '600' as const,
    lineHeight: scaleFontSize(22),
  },
  body1: {
    fontSize: scaleFontSize(16),
    fontWeight: '400' as const,
    lineHeight: scaleFontSize(24),
  },
  body2: {
    fontSize: scaleFontSize(14),
    fontWeight: '400' as const,
    lineHeight: scaleFontSize(20),
  },
  caption: {
    fontSize: scaleFontSize(12),
    fontWeight: '400' as const,
    lineHeight: scaleFontSize(16),
  },
  button: {
    fontSize: scaleFontSize(14),
    fontWeight: '600' as const,
    lineHeight: scaleFontSize(20),
    textTransform: 'uppercase' as const,
  },
};

export const borderRadius = {
  sm: moderateScale(4),
  md: moderateScale(8),
  lg: moderateScale(12),
  xl: moderateScale(16),
  round: moderateScale(999),
};

export const shadows = {
  small: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const theme = {
  colors,
  spacing,
  typography,
  borderRadius,
  shadows,
};

export type Theme = typeof theme;

// Made with Bob
