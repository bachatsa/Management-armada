import {NativeStackScreenProps} from '@react-navigation/native-stack';
import React, {useCallback, useMemo, useRef, useState} from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {EmptyState} from '../components/EmptyState';
import {ErrorView} from '../components/ErrorView';
import {FilterBar} from '../components/FilterBar';
import {FilterPanel} from '../components/FilterPanel';
import {LoadingIndicator} from '../components/LoadingIndicator';
import {SyncIndicator} from '../components/SyncIndicator';
import {VehicleCard} from '../components/VehicleCard';
import {
  FILTER_SECTIONS,
  STATUS_OPTIONS,
  mapRoutesToOptions,
  mapTripsToOptions,
} from '../filters/filterConfig';
import {useVehicleFilters} from '../filters/useVehicleFilters';
import {useRoutes} from '../hooks/useRoutes';
import {useVehicleList} from '../hooks/useVehicleList';
import {RootStackParamList} from '../navigation/types';
import {colors, spacing, typography} from '../theme';
import {getErrorMessage} from '../utils/errorMessage';
import {filterVehiclesBySearch} from '../utils/searchVehicles';

type Props = NativeStackScreenProps<RootStackParamList, 'VehicleList'>;

export const VehicleListScreen = ({navigation}: Props) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isPullRefreshing, setIsPullRefreshing] = useState(false);
  const isLoadingMoreRef = useRef(false);

  const routesQuery = useRoutes();
  const routes = routesQuery.data ?? [];
  const filters = useVehicleFilters(routes);

  const apiFilters = useMemo(
    () => ({
      routeIds: filters.appliedFilters.routeIds,
      tripIds: filters.appliedFilters.tripIds,
      statuses: filters.appliedFilters.statuses,
    }),
    [
      filters.appliedFilters.routeIds,
      filters.appliedFilters.tripIds,
      filters.appliedFilters.statuses,
    ],
  );

  const isSearching = searchQuery.trim().length > 0;

  const vehiclesQuery = useVehicleList(apiFilters, {
    pauseBackgroundSync: isSearching,
  });

  const allVehicles = useMemo(
    () => vehiclesQuery.data?.pages.flatMap(page => page.vehicles) ?? [],
    [vehiclesQuery.data?.pages],
  );

  const vehicles = useMemo(
    () => filterVehiclesBySearch(allVehicles, searchQuery),
    [allVehicles, searchQuery],
  );

  const isInitialLoading = vehiclesQuery.isPending && !vehiclesQuery.data;
  const isBackgroundSyncing =
    !isSearching &&
    vehiclesQuery.isFetching &&
    !vehiclesQuery.isFetchingNextPage &&
    !isPullRefreshing &&
    allVehicles.length > 0;

  const trips = filters.tripsQuery.data ?? [];

  const sectionOptions = useMemo(() => {
    switch (filters.activeSection) {
      case 'routeIds':
        return mapRoutesToOptions(routes);
      case 'tripIds':
        return mapTripsToOptions(trips);
      case 'statuses':
        return STATUS_OPTIONS;
      default:
        return [];
    }
  }, [filters.activeSection, routes, trips]);

  const handlePullRefresh = useCallback(async () => {
    setIsPullRefreshing(true);
    try {
      await vehiclesQuery.refetch();
    } finally {
      setIsPullRefreshing(false);
    }
  }, [vehiclesQuery]);

  const handleLoadMore = useCallback(() => {
    if (isSearching || isLoadingMoreRef.current) {
      return;
    }

    if (
      vehiclesQuery.hasNextPage &&
      !vehiclesQuery.isFetchingNextPage &&
      !vehiclesQuery.isFetching
    ) {
      isLoadingMoreRef.current = true;
      vehiclesQuery.fetchNextPage().finally(() => {
        isLoadingMoreRef.current = false;
      });
    }
  }, [isSearching, vehiclesQuery]);

  if (isInitialLoading) {
    return (
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <LoadingIndicator fullScreen message="Memuat daftar kendaraan..." />
      </SafeAreaView>
    );
  }

  if (vehiclesQuery.isError && allVehicles.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <ErrorView
          message={getErrorMessage(vehiclesQuery.error)}
          onRetry={() => vehiclesQuery.refetch()}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Manajemen Armada</Text>
        <Text style={styles.heroSubtitle}>
          {isSearching
            ? vehicles.length > 0
              ? `${vehicles.length} hasil untuk "${searchQuery.trim()}"`
              : `Tidak ada hasil untuk "${searchQuery.trim()}"`
            : null}
        </Text>
        {isBackgroundSyncing ? <SyncIndicator /> : null}
      </View>

      <FilterBar
        searchQuery={searchQuery}
        activeFilterCount={filters.activeFilterCount}
        activeChips={filters.activeChips}
        onSearchChange={setSearchQuery}
        onOpenFilters={filters.openPanel}
        onRemoveChip={filters.removeChip}
        onClearAll={filters.clearAllFilters}
      />

      <FlatList
        data={vehicles}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <VehicleCard
            vehicle={item}
            onPress={vehicleId =>
              navigation.navigate('VehicleDetail', {vehicleId})
            }
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={isPullRefreshing}
            onRefresh={handlePullRefresh}
            tintColor={colors.primary}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        ListEmptyComponent={
          <EmptyState
            message={
              isSearching
                ? allVehicles.length > 0
                  ? 'Tidak ada kendaraan yang cocok di data yang sudah dimuat. Hapus pencarian lalu scroll untuk memuat lebih banyak.'
                  : 'Belum ada data kendaraan. Tarik ke bawah untuk refresh.'
                : 'Tidak ada kendaraan yang cocok dengan filter saat ini. Coba ubah kriteria filter.'
            }
          />
        }
        ListFooterComponent={
          !isSearching && vehiclesQuery.isFetchingNextPage ? (
            <LoadingIndicator compact message="Memuat lebih banyak..." />
          ) : null
        }
        contentContainerStyle={
          vehicles.length === 0 ? styles.emptyContent : styles.listContent
        }
      />

      <FilterPanel
        visible={filters.panelVisible}
        activeSection={filters.activeSection}
        sections={FILTER_SECTIONS}
        options={sectionOptions}
        selectedIds={filters.getSectionSelection()}
        onSectionChange={filters.setActiveSection}
        onSelectionChange={filters.updateDraftSection}
        onClose={filters.closePanel}
        onApply={filters.applyFilters}
        onClearSection={filters.clearActiveSection}
        isLoadingOptions={
          filters.panelVisible &&
          (routesQuery.isLoading || filters.tripsQuery.isLoading)
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  heroTitle: {
    ...typography.title,
    color: colors.textPrimary,
    fontSize: 22,
  },
  heroSubtitle: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  listContent: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});
