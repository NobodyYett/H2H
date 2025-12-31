export const colors = {
  accent: '#8B5CF6',
  light: {
    bg: '#F7F7F9',
    surface: '#FFFFFF',
    text: '#0B0B0F',
    text2: '#5B5B66',
    border: '#E7E7EF',
  },
  dark: {
    bg: '#0A0A0F',
    surface: '#12121A',
    text: '#F4F4F7',
    text2: '#A4A4B2',
    border: '#222233',
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const radius = {
  card: 24,
  button: 16,
  small: 12,
};

export const typography = {
  h1: {
    fontSize: 28,
    fontWeight: '600' as const,
    lineHeight: 34,
  },
  h2: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 26,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  small: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 18,
  },
};

export const buttonHeight = 56;
