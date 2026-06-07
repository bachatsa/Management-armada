export const colors = {
  background: '#EEF4FF',
  surface: '#FFFFFF',
  surfaceMuted: '#E2ECFF',
  border: '#C7D7F5',
  borderLight: '#D9E6FA',

  textPrimary: '#0C1B3D',
  textSecondary: '#3D5080',
  textMuted: '#6B7FA8',
  textInverse: '#FFFFFF',

  primary: '#003DA5',
  primaryLight: '#D6E4FF',
  primaryDark: '#002B75',

  accent: '#ED8B00',
  accentLight: '#FFE8C2',

  success: '#00843D',
  successLight: '#C8F5DC',
  warning: '#F59E0B',
  warningLight: '#FEF0C2',
  info: '#0284C7',
  infoLight: '#BAE6FD',
  danger: '#DA291C',
  dangerLight: '#FFD6D2',

  transitRed: '#DA291C',
  transitRedLight: '#FFE4E1',
  transitOrange: '#ED8B00',
  transitOrangeLight: '#FFE8C2',
  transitBlue: '#003DA5',
  transitBlueLight: '#D6E4FF',
  transitGreen: '#00843D',
  transitGreenLight: '#C8F5DC',

  empty: '#94A3B8',
  emptyLight: '#F1F5F9',
  emptyBorder: '#CBD5E1',
  emptyText: '#64748B',

  overlay: 'rgba(12, 27, 61, 0.45)',
  heroOverlay: 'rgba(255, 255, 255, 0.14)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
};

export const typography = {
  hero: {fontSize: 28, fontWeight: '800' as const, letterSpacing: -0.5},
  title: {fontSize: 20, fontWeight: '700' as const, letterSpacing: -0.3},
  subtitle: {fontSize: 16, fontWeight: '600' as const},
  body: {fontSize: 14, fontWeight: '400' as const},
  bodyMedium: {fontSize: 14, fontWeight: '500' as const},
  caption: {fontSize: 12, fontWeight: '500' as const},
  label: {fontSize: 11, fontWeight: '600' as const, letterSpacing: 0.5},
};

export const shadow = {
  card: {
    shadowColor: '#003DA5',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: {width: 0, height: 6},
    elevation: 4,
  },
  soft: {
    shadowColor: '#003DA5',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 3},
    elevation: 2,
  },
  badge: {
    shadowColor: '#0C1B3D',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
    elevation: 2,
  },
};
