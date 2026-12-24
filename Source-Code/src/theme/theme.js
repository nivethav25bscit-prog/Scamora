/**
 * Scamora Official Theme
 * Domain: Legal Awareness & Scam Education
 *
 * Includes the official Scamora Color Palette, typography scale,
 * spacing tokens, border radius scale, and elevation shadows.
 */

export const colors = {
  // Core brand & surface palette
  midnightBlack: '#05090D',
  deepNavy: '#061B2B',
  emeraldGreen: '#00C98B',
  electricBlue: '#087BC2',
  neonCyan: '#19D9F2',
  skyBlue: '#69CFFF',
  white: '#FFFFFF',

  // Semantic status colors
  warningYellow: '#FFD54F',
  dangerRed: '#FF647C',

  // Semantic aliases for UI roles
  background: '#05090D',
  surface: '#061B2B',
  surfaceElevated: '#0B253A',
  primary: '#00C98B',
  secondary: '#087BC2',
  accent: '#19D9F2',
  info: '#69CFFF',
  warning: '#FFD54F',
  danger: '#FF647C',
  textPrimary: '#FFFFFF',
  textSecondary: '#B3C7D6',
  textMuted: '#7A95AA',
  border: 'rgba(105, 207, 255, 0.18)',
  borderFocus: '#19D9F2',
};

export const typography = {
  fontFamily: {
    display: 'Plus Jakarta Sans, Inter, system-ui, sans-serif',
    body: 'Inter, system-ui, sans-serif',
    mono: 'JetBrains Mono, monospace',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    display: 34,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.65,
  },
  variants: {
    display: {
      fontSize: 34,
      fontWeight: '700',
      lineHeight: 1.2,
      letterSpacing: -0.5,
      color: '#FFFFFF',
    },
    h1: {
      fontSize: 28,
      fontWeight: '700',
      lineHeight: 1.25,
      letterSpacing: -0.3,
      color: '#FFFFFF',
    },
    h2: {
      fontSize: 22,
      fontWeight: '600',
      lineHeight: 1.3,
      letterSpacing: -0.2,
      color: '#FFFFFF',
    },
    h3: {
      fontSize: 18,
      fontWeight: '600',
      lineHeight: 1.35,
      color: '#FFFFFF',
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 1.5,
      color: '#FFFFFF',
    },
    bodySmall: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 1.5,
      color: '#B3C7D6',
    },
    caption: {
      fontSize: 12,
      fontWeight: '500',
      lineHeight: 1.4,
      letterSpacing: 0.2,
      color: '#7A95AA',
    },
    button: {
      fontSize: 15,
      fontWeight: '600',
      lineHeight: 1.2,
      letterSpacing: 0.3,
    },
  },
};

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  screenHorizontal: 16,
  screenVertical: 20,
  cardPadding: 16,
  sectionGap: 24,
};

export const borderRadius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 9999,
};

export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    boxShadow: 'none',
  },
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.25)',
  },
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.35)',
  },
  lg: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.45,
    shadowRadius: 24,
    elevation: 12,
    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.45)',
  },
  cyanGlow: {
    shadowColor: '#19D9F2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 8,
    boxShadow: '0 4px 14px rgba(25, 217, 242, 0.30)',
  },
  emeraldGlow: {
    shadowColor: '#00C98B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 8,
    boxShadow: '0 4px 14px rgba(0, 201, 139, 0.30)',
  },
};

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
};

export default theme;
