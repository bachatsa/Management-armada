import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, radius, spacing} from '../theme';

interface MissingChipProps {
  label: string;
}

export const isEmptyDisplayValue = (value?: string | null): boolean => {
  if (!value) {
    return true;
  }

  const trimmed = value.trim();
  return trimmed.length === 0 || trimmed === '-';
};

export const MissingChip = ({label}: MissingChipProps) => {
  return (
    <View style={styles.chip}>
      <View style={styles.dot} />
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
};

interface DetailValueProps {
  value: string;
  emptyLabel?: string;
  align?: 'left' | 'right';
}

export const DetailValue = ({
  value,
  emptyLabel = 'Tidak tersedia',
  align = 'left',
}: DetailValueProps) => {
  const textAlign = align === 'right' ? styles.alignRight : styles.alignLeft;

  if (isEmptyDisplayValue(value)) {
    return (
      <Text style={[styles.emptyValue, textAlign]}>{emptyLabel}</Text>
    );
  }

  return <Text style={[styles.filledValue, textAlign]}>{value}</Text>;
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    alignSelf: 'flex-start',
    backgroundColor: colors.emptyLight,
    borderWidth: 1,
    borderColor: colors.emptyBorder,
    borderStyle: 'dashed',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.empty,
  },
  chipText: {
    color: colors.emptyText,
    fontSize: 12,
    fontWeight: '600',
  },
  emptyValue: {
    color: colors.emptyText,
    fontSize: 12,
    fontWeight: '500',
    fontStyle: 'italic',
  },
  filledValue: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
  },
  alignLeft: {
    textAlign: 'left',
  },
  alignRight: {
    textAlign: 'right',
  },
});
