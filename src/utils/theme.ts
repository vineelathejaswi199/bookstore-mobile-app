import { scaleFontSize, moderateScale } from './responsive';

export const colors = {
  primary: '#2E7D32',
  primaryDark: '#1B5E20',
  primaryLight: '#4CAF50',
  secondary: '#FF6F00',
  secondaryDark: '#E65100',
  secondaryLight: '#FF9800',
  
  background: '#FFFFFF',
  surface: '#F5F5F5',
  card: '#FFFFFF',
  
  text: '#212121',
  textSecondary: '#757575',
  textLight: '#BDBDBD',
  
  border: '#E0E0E0',
  divider: '#EEEEEE',
  
  success: '#4CAF50',
  warning: '#FFC107',
  error: '#F44336',
  info: '#2196F3',
  
  rating: '#FFC107',
  discount: '#F44336',
  
  white: '#FFFFFF',
  black: '#000000',
  
  overlay: 'rgba(0, 0, 0, 0.5)',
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
