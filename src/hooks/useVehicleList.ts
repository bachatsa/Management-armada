import {keepPreviousData, useInfiniteQuery} from '@tanstack/react-query';
import {fetchVehicles} from '../api/vehicles.api';
import {PAGE_SIZE, VEHICLE_REFETCH_INTERVAL_MS} from '../constants/api';
import {ApiVehicleFilters} from '../types/mbta.types';

interface UseVehicleListOptions {
  pauseBackgroundSync?: boolean;
}

export const useVehicleList = (
  filters: ApiVehicleFilters,
  options: UseVehicleListOptions = {},
) => {
  const {pauseBackgroundSync = false} = options;

  return useInfiniteQuery({
    queryKey: [
      'vehicles',
      filters.routeIds,
      filters.tripIds,
      filters.statuses,
    ],
    initialPageParam: 0,
    queryFn: ({pageParam}) => fetchVehicles(pageParam, filters),
    getNextPageParam: (lastPage, _pages, lastPageParam) => {
      if (!lastPage.hasMore) {
        return undefined;
      }

      return lastPageParam + PAGE_SIZE;
    },
    placeholderData: keepPreviousData,
    staleTime: VEHICLE_REFETCH_INTERVAL_MS,
    refetchInterval: pauseBackgroundSync ? false : VEHICLE_REFETCH_INTERVAL_MS,
    refetchIntervalInBackground: !pauseBackgroundSync,
  });
};
