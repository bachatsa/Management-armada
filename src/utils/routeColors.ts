import {colors} from '../theme';

const ROUTE_COLOR_PALETTE = [
  '#1B4D8C',
  '#DA291C',
  '#ED8B00',
  '#00843D',
  '#003DA5',
  '#7B2D8E',
  '#008EAA',
  '#FFC72C',
  '#D97706',
  '#059669',
];

const MBTA_ROUTE_COLORS: Record<string, string> = {
  Red: 'DA291C',
  Orange: 'ED8B00',
  Blue: '003DA5',
  Green: '00843D',
  Mattapan: '00843D',
  Silver: 'A1AFC1',
  Ferry: '008EAA',
  'Green-B': '00843C',
  'Green-C': '00843C',
  'Green-D': '00843C',
  'Green-E': '00843C',
};

const hashString = (value: string): number => {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }

  return Math.abs(hash);
};

export const normalizeHexColor = (color?: string | null): string | null => {
  if (!color?.trim()) {
    return null;
  }

  const cleaned = color.trim().replace('#', '');

  if (!/^[0-9A-Fa-f]{6}$/.test(cleaned)) {
    return null;
  }

  return `#${cleaned.toUpperCase()}`;
};

const getColorFromRouteId = (routeId: string): string | null => {
  const matchedEntry = Object.entries(MBTA_ROUTE_COLORS).find(([key]) =>
    routeId.includes(key),
  );

  if (matchedEntry) {
    return `#${matchedEntry[1]}`;
  }

  return null;
};

export const getRouteDisplayColor = (
  color?: string | null,
  routeId?: string | null,
): string => {
  const normalized = normalizeHexColor(color);

  if (normalized) {
    return normalized;
  }

  if (routeId) {
    const routeColor = getColorFromRouteId(routeId);

    if (routeColor) {
      return routeColor;
    }

    return ROUTE_COLOR_PALETTE[hashString(routeId) % ROUTE_COLOR_PALETTE.length];
  }

  return colors.empty;
};

export const getContrastTextColor = (backgroundColor: string): string => {
  const normalized = normalizeHexColor(backgroundColor);

  if (!normalized) {
    return colors.textInverse;
  }

  const hex = normalized.replace('#', '');
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance > 0.62 ? colors.textPrimary : colors.textInverse;
};

export const hasRouteColor = (color?: string | null): boolean => {
  return normalizeHexColor(color) !== null;
};
