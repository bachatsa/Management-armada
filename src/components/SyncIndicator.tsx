import React from 'react';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import {colors, radius, spacing} from '../theme';

interface SyncIndicatorProps {
  message?: string;
}

export const SyncIndicator = ({
  message = 'Memperbarui data...',
}: SyncIndicatorProps) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="small" color={colors.primary} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  text: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
});
