import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {ActiveFilterChip} from '../filters/useVehicleFilters';
import {colors, radius, spacing, typography} from '../theme';

interface FilterBarProps {
  searchQuery: string;
  activeFilterCount: number;
  activeChips: ActiveFilterChip[];
  onSearchChange: (value: string) => void;
  onOpenFilters: () => void;
  onRemoveChip: (chip: ActiveFilterChip) => void;
  onClearAll: () => void;
}

export const FilterBar = ({
  searchQuery,
  activeFilterCount,
  activeChips,
  onSearchChange,
  onOpenFilters,
  onRemoveChip,
  onClearAll,
}: FilterBarProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TextInput
          value={searchQuery}
          onChangeText={onSearchChange}
          placeholder="Cari label, rute, atau trip..."
          placeholderTextColor={colors.textMuted}
          style={styles.searchInput}
        />
        {searchQuery.length > 0 ? (
          <Pressable
            style={styles.clearSearch}
            onPress={() => onSearchChange('')}
            hitSlop={8}>
            <Text style={styles.clearSearchText}>✕</Text>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.actionRow}>
        <Pressable style={styles.filterButton} onPress={onOpenFilters}>
          <Text style={styles.filterButtonIcon}>⚙</Text>
          <Text style={styles.filterButtonText}>Filter</Text>
          {activeFilterCount > 0 ? (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
            </View>
          ) : null}
        </Pressable>

        {activeFilterCount > 0 ? (
          <Pressable style={styles.resetButton} onPress={onClearAll}>
            <Text style={styles.resetText}>Hapus Semua</Text>
          </Pressable>
        ) : null}
      </View>

      {activeChips.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}>
          {activeChips.map(chip => (
            <Pressable
              key={chip.id}
              style={styles.chip}
              onPress={() => onRemoveChip(chip)}>
              <Text style={styles.chipLabel}>{chip.label}</Text>
              <Text style={styles.chipRemove}>✕</Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: spacing.md,
  },
  searchRow: {
    position: 'relative',
  },
  searchInput: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    paddingRight: 40,
    color: colors.textPrimary,
    fontSize: 15,
  },
  clearSearch: {
    position: 'absolute',
    right: spacing.md,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  clearSearchText: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.full,
  },
  filterButtonIcon: {
    fontSize: 14,
  },
  filterButtonText: {
    ...typography.bodyMedium,
    color: colors.primary,
    fontWeight: '700',
  },
  filterBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  filterBadgeText: {
    color: colors.textInverse,
    fontSize: 11,
    fontWeight: '700',
  },
  resetButton: {
    paddingVertical: spacing.sm,
  },
  resetText: {
    color: colors.accent,
    fontWeight: '600',
    fontSize: 13,
  },
  hintText: {
    flex: 1,
    color: colors.textMuted,
    fontSize: 12,
  },
  chipRow: {
    gap: spacing.sm,
    paddingRight: spacing.lg,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  chipLabel: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  chipRemove: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
  },
});
