import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {RouteSummary} from '../types/mbta.types';
import {radius} from '../theme';
import {
  getContrastTextColor,
  getRouteDisplayColor,
  hasRouteColor,
} from '../utils/routeColors';

interface RouteBadgeProps {
  route: RouteSummary;
  compact?: boolean;
}

export const RouteBadge = ({route, compact = false}: RouteBadgeProps) => {
  const backgroundColor = getRouteDisplayColor(route.color, route.id);
  const textColor = getContrastTextColor(backgroundColor);
  const isFallbackColor = !hasRouteColor(route.color);
  const shortLabel =
    route.shortName.trim() || route.longName.trim() || route.id;
  const showLongName = !compact && route.longName.trim() !== shortLabel;

  return (
    <View
      style={[
        styles.badge,
        {backgroundColor},
        isFallbackColor ? styles.fallbackBadge : undefined,
      ]}>
      <Text
        style={[
          styles.shortName,
          {color: textColor},
          compact ? styles.shortNameCompact : undefined,
        ]}>
        {shortLabel}
      </Text>
      {showLongName ? (
        <Text style={[styles.longName, {color: textColor}]} numberOfLines={1}>
          {route.longName}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
    maxWidth: '100%',
  },
  fallbackBadge: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  shortName: {
    fontSize: 13,
    fontWeight: '800',
  },
  shortNameCompact: {
    fontSize: 12,
  },
  longName: {
    fontSize: 12,
    fontWeight: '500',
    flexShrink: 1,
    opacity: 0.92,
  },
});
