import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {VehicleStatus} from '../types/mbta.types';
import {colors, radius} from '../theme';
import {getStatusStyle, getStatusLabel} from '../utils/formatters';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

export const StatusBadge = ({status, size = 'md'}: StatusBadgeProps) => {
  const style = getStatusStyle(status as VehicleStatus);

  return (
    <View
      style={[
        styles.badge,
        size === 'sm' ? styles.badgeSm : undefined,
        {backgroundColor: style.background},
      ]}>
      <View style={[styles.dot, {backgroundColor: style.dot}]} />
      <Text
        style={[
          styles.text,
          size === 'sm' ? styles.textSm : undefined,
          {color: style.text},
        ]}>
        {getStatusLabel(status)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
  },
  badgeSm: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
  textSm: {
    fontSize: 11,
  },
});
