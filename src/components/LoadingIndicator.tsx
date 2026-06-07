import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {colors, spacing} from '../theme';

interface LoadingIndicatorProps {
  message?: string;
  fullScreen?: boolean;
  compact?: boolean;
  style?: ViewStyle;
}

export const LoadingIndicator = ({
  message = 'Memuat data...',
  fullScreen = false,
  compact = false,
  style,
}: LoadingIndicatorProps) => {
  return (
    <View
      style={[
        styles.container,
        fullScreen ? styles.fullScreen : undefined,
        compact ? styles.compact : undefined,
        style,
      ]}>
      <ActivityIndicator
        size={compact ? 'small' : 'large'}
        color={colors.primary}
      />
      {message ? (
        <Text style={[styles.message, compact ? styles.messageCompact : undefined]}>
          {message}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
    gap: spacing.md,
  },
  fullScreen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  compact: {
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  message: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  messageCompact: {
    fontSize: 12,
  },
});
