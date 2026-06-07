import {NativeStackScreenProps} from '@react-navigation/native-stack';
import React, {useLayoutEffect} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {ErrorView} from '../components/ErrorView';
import {LoadingIndicator} from '../components/LoadingIndicator';
import {DetailValue, MissingChip, isEmptyDisplayValue} from '../components/MissingField';
import {RouteBadge} from '../components/RouteBadge';
import {StatusBadge} from '../components/StatusBadge';
import {VehicleMap} from '../components/VehicleMap';
import {useVehicleDetail} from '../hooks/useVehicleDetail';
import {RootStackParamList} from '../navigation/types';
import {colors, radius, shadow, spacing, typography} from '../theme';
import {
  formatBearing,
  formatCoordinate,
  formatRelativeTime,
  formatSpeed,
  formatUpdatedAt,
} from '../utils/formatters';
import {getErrorMessage} from '../utils/errorMessage';
import {getRouteDisplayColor} from '../utils/routeColors';

type Props = NativeStackScreenProps<RootStackParamList, 'VehicleDetail'>;

const DetailRow = ({label, value}: {label: string; value: string}) => (
  <View style={styles.row}>
    <Text style={styles.rowLabel}>{label}</Text>
    <DetailValue value={value} align="right" />
  </View>
);

const MetricItem = ({
  label,
  value,
  emptyLabel,
}: {
  label: string;
  value: string;
  emptyLabel: string;
}) => {
  const isEmpty = isEmptyDisplayValue(value);

  return (
    <View style={[styles.detailItem, isEmpty ? styles.detailItemEmpty : undefined]}>
      <Text style={styles.detailLabel}>{label}</Text>
      <DetailValue value={value} emptyLabel={emptyLabel} />
    </View>
  );
};

export const VehicleDetailScreen = ({route, navigation}: Props) => {
  const {vehicleId} = route.params;
  const {data, isLoading, isError, error, refetch} = useVehicleDetail(vehicleId);

  useLayoutEffect(() => {
    if (data?.label) {
      navigation.setOptions({title: data.label});
    }
  }, [data?.label, navigation]);

  if (isLoading) {
    return <LoadingIndicator fullScreen message="Memuat detail kendaraan..." />;
  }

  if (isError || !data) {
    return (
      <ErrorView
        message={getErrorMessage(error)}
        onRetry={() => refetch()}
      />
    );
  }

  const routeColor = data.route
    ? getRouteDisplayColor(data.route.color, data.route.id)
    : colors.empty;

  const latitude = formatCoordinate(data.latitude);
  const longitude = formatCoordinate(data.longitude);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}>
      <View
        style={[
          styles.heroCard,
          {borderLeftColor: routeColor},
          !data.route ? styles.heroCardEmpty : undefined,
        ]}>
        <Text style={styles.heroLabel}>{data.label}</Text>
        <StatusBadge status={data.currentStatus} />
        {data.route ? (
          <RouteBadge route={data.route} />
        ) : (
          <MissingChip label="Rute tidak tersedia" />
        )}
        <Text style={styles.heroMeta}>
          Diperbarui {formatRelativeTime(data.updatedAt)}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Posisi Kendaraan</Text>
        <View style={styles.mapWrapper}>
          <VehicleMap
            latitude={data.latitude}
            longitude={data.longitude}
            label={data.label}
          />
        </View>
        <View style={styles.detailGrid}>
          <MetricItem
            label="Latitude"
            value={latitude}
            emptyLabel="Belum tersedia"
          />
          <MetricItem
            label="Longitude"
            value={longitude}
            emptyLabel="Belum tersedia"
          />
          <MetricItem
            label="Bearing"
            value={formatBearing(data.bearing)}
            emptyLabel="Belum tersedia"
          />
          <MetricItem
            label="Kecepatan"
            value={formatSpeed(data.speed)}
            emptyLabel="Belum tersedia"
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Informasi Perjalanan</Text>
        <DetailRow
          label="Update Terakhir"
          value={formatUpdatedAt(data.updatedAt)}
        />
        <DetailRow label="ID Kendaraan" value={data.id} />
        <DetailRow
          label="Rute"
          value={
            data.route
              ? `${data.route.shortName} · ${data.route.longName}`
              : '-'
          }
        />
        <DetailRow
          label="Trip"
          value={data.trip?.headsign ?? '-'}
        />
        <DetailRow label="Stop" value={data.stop?.name ?? '-'} />
        <DetailRow
          label="Arah"
          value={
            data.directionId !== null && data.directionId !== undefined
              ? data.directionId === 0
                ? 'Outbound'
                : 'Inbound'
              : '-'
          }
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderLeftWidth: 5,
    ...shadow.soft,
  },
  heroCardEmpty: {
    borderLeftColor: colors.empty,
    backgroundColor: colors.emptyLight,
  },
  heroLabel: {
    ...typography.title,
    color: colors.textPrimary,
    fontSize: 24,
  },
  heroMeta: {
    color: colors.textMuted,
    fontSize: 13,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: spacing.md,
    ...shadow.soft,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.textPrimary,
  },
  mapWrapper: {
    borderRadius: radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  detailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  detailItem: {
    width: '48%',
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    padding: spacing.md,
    gap: spacing.xs,
  },
  detailItemEmpty: {
    backgroundColor: colors.emptyLight,
    borderWidth: 1,
    borderColor: colors.emptyBorder,
    borderStyle: 'dashed',
  },
  detailLabel: {
    ...typography.label,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  rowLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    flex: 1,
  },
});
