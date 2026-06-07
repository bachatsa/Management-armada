import {STATUS_LABELS} from '../filters/filterConfig';
import {VehicleStatus} from '../types/mbta.types';
import {colors} from '../theme';

export const getStatusLabel = (status: string): string => {
  return STATUS_LABELS[status as VehicleStatus] ?? status.replace(/_/g, ' ');
};

export const formatVehicleStatus = (status: string): string => {
  return getStatusLabel(status);
};

export const getStatusStyle = (status: VehicleStatus | string) => {
  switch (status) {
    case 'IN_TRANSIT_TO':
      return {
        background: colors.infoLight,
        text: colors.info,
        dot: colors.info,
      };
    case 'INCOMING_AT':
      return {
        background: colors.accentLight,
        text: colors.accent,
        dot: colors.accent,
      };
    case 'STOPPED_AT':
      return {
        background: colors.successLight,
        text: colors.success,
        dot: colors.success,
      };
    case 'PREPARING_TO_LEAVE':
      return {
        background: colors.primaryLight,
        text: colors.primary,
        dot: colors.primary,
      };
    default:
      return {
        background: colors.surfaceMuted,
        text: colors.textSecondary,
        dot: colors.textMuted,
      };
  }
};

export const formatCoordinate = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '-';
  }

  return value.toFixed(5);
};

export const formatUpdatedAt = (value: string | null | undefined): string => {
  if (!value) {
    return '-';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

export const formatRelativeTime = (
  value: string | null | undefined,
): string => {
  if (!value) {
    return '-';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);

  if (diffSec < 60) {
    return `${diffSec} detik lalu`;
  }

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    return `${diffMin} menit lalu`;
  }

  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) {
    return `${diffHour} jam lalu`;
  }

  return formatUpdatedAt(value);
};

export const formatSpeed = (speed: number | null | undefined): string => {
  if (speed === null || speed === undefined) {
    return '-';
  }

  return `${speed.toFixed(1)} mph`;
};

export const formatBearing = (bearing: number | null | undefined): string => {
  if (bearing === null || bearing === undefined) {
    return '-';
  }

  return `${Math.round(bearing)}°`;
};
