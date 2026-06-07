import {
  FILTER_PAGE_SIZE,
  MBTA_BASE_URL,
  PAGE_SIZE,
} from '../constants/api';
import {
  JsonApiResponse,
  PaginatedVehiclesResult,
  RouteResource,
  RouteSummary,
  TripResource,
  TripSummary,
  ApiVehicleFilters,
  VehicleResource,
} from '../types/mbta.types';
import {
  mapRouteResource,
  mapTripResource,
  mapVehicleResource,
} from '../utils/jsonApi';
import {apiClient} from './client';

const buildVehicleQueryParams = (
  offset: number,
  filters: ApiVehicleFilters,
): Record<string, string | number> => {
  const params: Record<string, string | number> = {
    'page[limit]': PAGE_SIZE,
    'page[offset]': offset,
    include: 'route,trip',
  };

  if (filters.tripIds.length > 0) {
    params['filter[trip]'] = filters.tripIds.join(',');
    return params;
  }

  if (filters.routeIds.length > 0) {
    params['filter[route]'] = filters.routeIds.join(',');
  }

  return params;
};

const applyClientFilters = (
  vehicles: ReturnType<typeof mapVehicleResource>[],
  filters: ApiVehicleFilters,
) => {
  let result = vehicles;

  if (filters.tripIds.length > 0 && filters.routeIds.length > 0) {
    result = result.filter(vehicle => {
      if (!vehicle.route?.id) {
        return false;
      }
      return filters.routeIds.includes(vehicle.route.id);
    });
  }

  if (filters.statuses.length > 0) {
    result = result.filter(vehicle =>
      filters.statuses.includes(
        vehicle.currentStatus as (typeof filters.statuses)[number],
      ),
    );
  }

  return result;
};

export const fetchVehicles = async (
  offset: number,
  filters: ApiVehicleFilters,
): Promise<PaginatedVehiclesResult> => {
  const response = await apiClient.get<JsonApiResponse<VehicleResource[]>>(
    '/vehicles',
    {
      params: buildVehicleQueryParams(offset, filters),
    },
  );

  const mapped = response.data.data.map(item =>
    mapVehicleResource(item, response.data.included),
  );

  const vehicles = applyClientFilters(mapped, filters);

  return {
    vehicles,
    hasMore: response.data.data.length === PAGE_SIZE,
    offset,
  };
};

export const fetchVehicleById = async (vehicleId: string) => {
  const response = await apiClient.get<JsonApiResponse<VehicleResource>>(
    `/vehicles/${vehicleId}`,
    {
      params: {
        include: 'route,trip,stop',
      },
    },
  );

  return mapVehicleResource(response.data.data, response.data.included);
};

export const fetchRoutes = async (): Promise<RouteSummary[]> => {
  const response = await apiClient.get<JsonApiResponse<RouteResource[]>>(
    '/routes',
    {
      params: {
        'page[limit]': FILTER_PAGE_SIZE,
        sort: 'id',
      },
    },
  );

  return response.data.data.map(mapRouteResource);
};

export const fetchTrips = async (routeIds: string[]): Promise<TripSummary[]> => {
  const params: Record<string, string | number> = {
    'page[limit]': FILTER_PAGE_SIZE,
    sort: 'id',
  };

  if (routeIds.length > 0) {
    params['filter[route]'] = routeIds.join(',');
  }

  const response = await apiClient.get<JsonApiResponse<TripResource[]>>('/trips', {
    params,
  });

  return response.data.data.map(trip => {
    const routeRelationship = trip.relationships?.route?.data;
    return mapTripResource(trip, routeRelationship?.id ?? null);
  });
};

export const getVehicleApiUrl = (vehicleId: string) =>
  `${MBTA_BASE_URL}/vehicles/${vehicleId}`;
