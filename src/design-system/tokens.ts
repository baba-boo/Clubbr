import { Platform, type ViewStyle } from 'react-native';

/** Klúbbr design tokens — single source of truth for the spec */

export const colors = {
  brand: {
    electricViolet: '#7C5CFF',
    deepIndigo: '#4B3D91',
    neonLavender: '#B497FF',
  },
  surface: {
    midnightBlack: '#0A0A0F',
    graphite: '#14141C',
    charcoalGlass: '#1D1D28',
    softSlate: '#2B2B38',
  },
  text: {
    softWhite: '#F4F4F7',
    mutedGray: '#A2A2B5',
    disabledGray: '#676778',
  },
  status: {
    emeraldGlow: '#3DDC97',
    softCrimson: '#FF5D73',
    amberGold: '#FFB84D',
    coolBlue: '#5DA9FF',
  },
} as const;

export type ColorToken = typeof colors;

/** Gradient stop lists for `expo-linear-gradient` */
export const gradients = {
  primaryAmbient: {
    colors: ['#7C5CFF', '#4B3D91'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  ticketPremium: {
    colors: ['#B497FF', '#7C5CFF'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  organizerTicket: {
    colors: ['#FFD76A', '#FFB347'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 40,
  '3xl': 48,
  '4xl': 64,
} as const;

export const radii = {
  small: 10,
  button: 14,
  card: 20,
  modal: 28,
  ticket: 32,
} as const;

/** CSS spec → RN approximations (tuned per platform) */
export function surfaceShadow(level: 1 | 2 | 3): ViewStyle {
  if (Platform.OS === 'android') {
    const elevation = level === 1 ? 4 : level === 2 ? 8 : 12;
    return { elevation };
  }
  if (level === 1) {
    return {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
    };
  }
  if (level === 2) {
    return {
      shadowColor: '#7C5CFF',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.18,
      shadowRadius: 24,
    };
  }
  return {
    shadowColor: '#7C5CFF',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.28,
    shadowRadius: 40,
  };
}

/** `cubic-bezier(0.22, 1, 0.36, 1)` — use with Reanimated `Easing.bezier(...)` */
export const motion = {
  durationFast: 150,
  durationStandard: 250,
  durationSlow: 400,
  easingBezier: [0.22, 1, 0.36, 1] as const,
} as const;

export const layout = {
  maxContentWidthMobile: 480,
  mobileOuterPadding: 16,
  mobileGutter: 16,
  maxContainerWidthDesktop: 1440,
  desktopGutter: 24,
} as const;

export const breakpoints = {
  mobileSmall: 320,
  mobile: 390,
  tablet: 768,
  desktop: 1024,
  largeDesktop: 1440,
} as const;

export type BreakpointName =
  | 'mobileSmall'
  | 'mobile'
  | 'tablet'
  | 'desktop'
  | 'largeDesktop';

/** Typography scale — headings use Inter (v1 cross-platform; SF Pro optional later) */
export const typography = {
  h1: {
    fontSize: 40,
    lineHeight: 48,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700' as const,
    letterSpacing: -0.4,
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '600' as const,
    letterSpacing: -0.2,
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600' as const,
    letterSpacing: -0.15,
  },
  bodyLarge: {
    fontSize: 18,
    lineHeight: 28,
    fontWeight: '400' as const,
    letterSpacing: 0,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400' as const,
    letterSpacing: 0,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400' as const,
    letterSpacing: 0,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500' as const,
    letterSpacing: 0.1,
  },
} as const;

export type TextVariant = keyof typeof typography;

export const semantic = {
  text: {
    primary: colors.text.softWhite,
    secondary: colors.text.mutedGray,
    disabled: colors.text.disabledGray,
    inverse: colors.surface.midnightBlack,
  },
  surface: {
    background: colors.surface.midnightBlack,
    card: colors.surface.graphite,
    elevated: colors.surface.charcoalGlass,
  },
  border: {
    subtle: colors.surface.softSlate,
    focus: colors.brand.electricViolet,
    error: colors.status.softCrimson,
  },
  brand: {
    primary: colors.brand.electricViolet,
    secondary: colors.brand.deepIndigo,
    accent: colors.brand.neonLavender,
  },
  status: colors.status,
} as const;

export const tokens = {
  colors,
  gradients,
  spacing,
  radii,
  motion,
  layout,
  breakpoints,
  typography,
  semantic,
} as const;

export type ThemeTokens = typeof tokens;
