import React, {useMemo, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {FILTER_SECTIONS} from '../filters/filterConfig';
import {colors, radius, spacing, typography} from '../theme';
import {
  FilterOption,
  FilterSectionConfig,
  FilterSectionKey,
} from '../types/filter.types';

export type {FilterOption};

interface FilterPanelProps {
  visible: boolean;
  activeSection: FilterSectionKey;
  sections: FilterSectionConfig[];
  options: FilterOption[];
  selectedIds: string[];
  onSectionChange: (key: FilterSectionKey) => void;
  onSelectionChange: (ids: string[]) => void;
  onClose: () => void;
  onApply: () => void;
  onClearSection: () => void;
  isLoadingOptions?: boolean;
}

export const FilterPanel = ({
  visible,
  activeSection,
  sections,
  options,
  selectedIds,
  onSectionChange,
  onSelectionChange,
  onClose,
  onApply,
  onClearSection,
  isLoadingOptions = false,
}: FilterPanelProps) => {
  const [search, setSearch] = useState('');

  const activeConfig = sections.find(s => s.key === activeSection);

  React.useEffect(() => {
    if (visible) {
      setSearch('');
    }
  }, [visible, activeSection]);

  const filteredOptions = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) {
      return options;
    }
    return options.filter(option => {
      const haystack = `${option.label} ${option.subtitle ?? ''}`.toLowerCase();
      return haystack.includes(keyword);
    });
  }, [options, search]);

  const toggleSelection = (id: string) => {
    onSelectionChange(
      selectedIds.includes(id)
        ? selectedIds.filter(item => item !== id)
        : [...selectedIds, id],
    );
  };

  const selectAll = () => {
    onSelectionChange(filteredOptions.map(option => option.id));
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Saring Kendaraan</Text>
              <Text style={styles.subtitle}>
                {activeConfig?.description ?? 'Pilih kriteria filter'}
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={8}>
              <Text style={styles.closeText}>Tutup</Text>
            </Pressable>
          </View>

          <View style={styles.tabRow}>
            {sections.map(section => {
              const isActive = section.key === activeSection;
              const count = section.key === activeSection ? selectedIds.length : 0;

              return (
                <Pressable
                  key={section.key}
                  style={[styles.tab, isActive ? styles.tabActive : undefined]}
                  onPress={() => onSectionChange(section.key)}>
                  <Text
                    style={[
                      styles.tabText,
                      isActive ? styles.tabTextActive : undefined,
                    ]}>
                    {section.label}
                  </Text>
                  {isActive && count > 0 ? (
                    <View style={styles.tabBadge}>
                      <Text style={styles.tabBadgeText}>{count}</Text>
                    </View>
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          <View style={styles.searchRow}>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder={activeConfig?.searchPlaceholder ?? 'Cari...'}
              style={styles.searchInput}
              placeholderTextColor={colors.textMuted}
            />
            <Pressable style={styles.quickAction} onPress={selectAll}>
              <Text style={styles.quickActionText}>Semua</Text>
            </Pressable>
          </View>

          {isLoadingOptions ? (
            <View style={styles.inlineLoader}>
              <ActivityIndicator size="small" color={colors.primary} />
              <Text style={styles.inlineLoaderText}>Memuat opsi...</Text>
            </View>
          ) : null}

          <FlatList
            data={filteredOptions}
            keyExtractor={item => item.id}
            style={styles.list}
            renderItem={({item}) => {
              const selected = selectedIds.includes(item.id);

              return (
                <Pressable
                  style={[
                    styles.option,
                    selected ? styles.optionSelected : undefined,
                  ]}
                  onPress={() => toggleSelection(item.id)}>
                  <View
                    style={[
                      styles.checkbox,
                      selected ? styles.checkboxSelected : undefined,
                    ]}>
                    {selected ? (
                      <Text style={styles.checkmark}>✓</Text>
                    ) : null}
                  </View>

                  <View
                    style={[
                      styles.colorDot,
                      {backgroundColor: item.color ?? colors.empty},
                    ]}
                  />

                  <View style={styles.optionContent}>
                    <Text style={styles.optionLabel}>{item.label}</Text>
                    {item.subtitle ? (
                      <Text style={styles.optionSubtitle}>{item.subtitle}</Text>
                    ) : null}
                  </View>
                </Pressable>
              );
            }}
            ListEmptyComponent={
              <Text style={styles.emptyText}>Tidak ada data yang cocok.</Text>
            }
          />

          <View style={styles.footer}>
            <Pressable style={styles.secondaryButton} onPress={onClearSection}>
              <Text style={styles.secondaryButtonText}>Reset Bagian</Text>
            </Pressable>
            <Pressable style={styles.primaryButton} onPress={onApply}>
              <Text style={styles.primaryButtonText}>Terapkan Filter</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    maxHeight: '88%',
    paddingBottom: spacing.lg,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    textTransform: 'none',
    letterSpacing: 0,
    fontSize: 13,
  },
  closeText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
  },
  tabActive: {
    backgroundColor: colors.primaryLight,
  },
  tabText: {
    color: colors.textSecondary,
    fontWeight: '600',
    fontSize: 13,
  },
  tabTextActive: {
    color: colors.primary,
  },
  tabBadge: {
    minWidth: 18,
    height: 18,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  tabBadgeText: {
    color: colors.textInverse,
    fontSize: 10,
    fontWeight: '700',
  },
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  searchInput: {
    flex: 1,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.textPrimary,
    fontSize: 14,
  },
  quickAction: {
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  quickActionText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 13,
  },
  inlineLoader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  inlineLoaderText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  list: {
    maxHeight: 340,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: spacing.md,
  },
  optionSelected: {
    backgroundColor: colors.primaryLight,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkmark: {
    color: colors.textInverse,
    fontSize: 12,
    fontWeight: '700',
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: radius.full,
  },
  optionContent: {
    flex: 1,
  },
  optionLabel: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  optionSubtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textSecondary,
    padding: spacing.xxl,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
  primaryButton: {
    flex: 1.4,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.textInverse,
    fontWeight: '600',
  },
});
