import {useQuery} from '@tanstack/react-query';
import {fetchTrips} from '../api/trips.api';

export const useTrips = (routeIds: string[]) => {
  return useQuery({
    queryKey: ['trips', routeIds],
    queryFn: () => fetchTrips(routeIds),
    staleTime: 1000 * 60 * 5,
  });
};
