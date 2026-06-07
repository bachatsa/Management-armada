import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {VehicleWithRelations} from '../types/mbta.types';
import {colors, radius, shadow, spacing, typography} from '../theme';
import {formatCoordinate, formatRelativeTime} from '../utils/formatters';
import {getRouteDisplayColor} from '../utils/routeColors';
import {DetailValue, MissingChip} from './MissingField';
import {RouteBadge} from './RouteBadge';
import {StatusBadge} from './StatusBadge';

interface VehicleCardProps {
  vehicle: VehicleWithRelations;
  onPress: (vehicleId: string) => void;
}

export const VehicleCard = ({vehicle, onPress}: VehicleCardProps) => {
  const routeColor = vehicle.route
    ? getRouteDisplayColor(vehicle.route.color, vehicle.route.id)
    : colors.empty;

  const latitude = formatCoordinate(vehicle.latitude);
  const longitude = formatCoordinate(vehicle.longitude);
  const hasCoordinates = latitude !== '-' && longitude !== '-';

  return (
    <Pressable
      style={({pressed}) => [styles.card, pressed ? styles.cardPressed : undefined]}
      onPress={() => onPress(vehicle.id)}>
      <View
        style={[
          styles.accentBar,
          {backgroundColor: routeColor},
          !vehicle.route ? styles.accentBarEmpty : undefined,
        ]}
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleBlock}>
            <Text style={styles.label}>{vehicle.label}</Text>
            <Text style={styles.updatedAt}>
              Diperbarui {formatRelativeTime(vehicle.updatedAt)}
            </Text>
          </View>
          <StatusBadge status={vehicle.currentStatus} size="sm" />
        </View>

        {vehicle.route ? (
          <RouteBadge route={vehicle.route} compact />
        ) : (
          <MissingChip label="Rute tidak tersedia" />
        )}

        {vehicle.trip?.headsign ? (
          <View style={styles.tripRow}>
            <Text style={styles.tripLabel}>Tujuan</Text>
            <Text style={styles.tripValue} numberOfLines={1}>
              {vehicle.trip.headsign}
            </Text>
          </View>
        ) : (
          <View style={styles.tripRowEmpty}>
            <Text style={styles.tripLabel}>Tujuan</Text>
            <Text style={styles.tripValueEmpty}>Tidak tersedia</Text>
          </View>
        )}

        <View style={styles.footer}>
          <View style={styles.coordBlock}>
            <Text style={styles.coordLabel}>Koordinat</Text>
            {hasCoordinates ? (
              <Text style={styles.coordValue}>
                {latitude}, {longitude}
              </Text>
            ) : (
              <DetailValue value="-" emptyLabel="Koordinat belum tersedia" />
            )}
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
    ...shadow.card,
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{scale: 0.995}],
  },
  accentBar: {
    width: 5,
  },
  accentBarEmpty: {
    borderStyle: 'dashed',
    borderRightWidth: 1,
    borderRightColor: colors.emptyBorder,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  titleBlock: {
    flex: 1,
    gap: spacing.xs,
  },
  label: {
    ...typography.subtitle,
    color: colors.textPrimary,
    fontSize: 17,
  },
  updatedAt: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: 'none',
    letterSpacing: 0,
    fontSize: 12,
  },
  tripRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  tripRowEmpty: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.emptyLight,
    borderWidth: 1,
    borderColor: colors.emptyBorder,
    borderStyle: 'dashed',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  tripLabel: {
    ...typography.label,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  tripValue: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  tripValueEmpty: {
    flex: 1,
    color: colors.emptyText,
    fontSize: 13,
    fontWeight: '500',
    fontStyle: 'italic',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    paddingTop: spacing.md,
  },
  coordBlock: {
    flex: 1,
    gap: 2,
  },
  coordLabel: {
    ...typography.label,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  coordValue: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  chevron: {
    color: colors.textMuted,
    fontSize: 22,
    fontWeight: '300',
    marginLeft: spacing.sm,
  },
});
