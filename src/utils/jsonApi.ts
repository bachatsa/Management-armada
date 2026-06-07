import {
  JsonApiResource,
  RouteAttributes,
  RouteResource,
  RouteSummary,
  StopAttributes,
  StopResource,
  StopSummary,
  TripAttributes,
  TripResource,
  TripSummary,
  VehicleAttributes,
  VehicleResource,
  VehicleWithRelations,
} from '../types/mbta.types';

type IncludedResource = JsonApiResource<string, Record<string, unknown>>;

const firstNonEmpty = (...values: (string | null | undefined)[]): string => {
  for (const value of values) {
    const trimmed = value?.trim();

    if (trimmed) {
      return trimmed;
    }
  }

  return '';
};

const buildIncludedMap = (included: IncludedResource[] = []) => {
  const map = new Map<string, IncludedResource>();

  included.forEach(item => {
    map.set(`${item.type}:${item.id}`, item);
  });

  return map;
};

const resolveRelationship = <TAttributes>(
  resource: VehicleResource,
  relationshipName: string,
  includedMap: Map<string, IncludedResource>,
): JsonApiResource<string, TAttributes> | null => {
  const relationship = resource.relationships?.[relationshipName]?.data;

  if (!relationship) {
    return null;
  }

  const included = includedMap.get(`${relationship.type}:${relationship.id}`);

  return (included as JsonApiResource<string, TAttributes>) ?? null;
};

const mapRoute = (route: RouteResource | null): RouteSummary | null => {
  if (!route) {
    return null;
  }

  return {
    id: route.id,
    longName: firstNonEmpty(route.attributes.long_name, route.id),
    shortName: firstNonEmpty(
      route.attributes.short_name,
      route.id,
      route.attributes.long_name,
    ),
    color: route.attributes.color,
  };
};

const mapTrip = (trip: TripResource | null): TripSummary | null => {
  if (!trip) {
    return null;
  }

  return {
    id: trip.id,
    headsign: trip.attributes.headsign ?? trip.attributes.name ?? trip.id,
    name: trip.attributes.name,
  };
};

const mapStop = (stop: StopResource | null): StopSummary | null => {
  if (!stop) {
    return null;
  }

  return {
    id: stop.id,
    name: stop.attributes.name ?? stop.id,
  };
};

export const mapVehicleResource = (
  resource: VehicleResource,
  included: IncludedResource[] = [],
): VehicleWithRelations => {
  const includedMap = buildIncludedMap(included);

  const routeResource = resolveRelationship<RouteAttributes>(
    resource,
    'route',
    includedMap,
  ) as RouteResource | null;

  const tripResource = resolveRelationship<TripAttributes>(
    resource,
    'trip',
    includedMap,
  ) as TripResource | null;

  const stopResource = resolveRelationship<StopAttributes>(
    resource,
    'stop',
    includedMap,
  ) as StopResource | null;

  return {
    id: resource.id,
    label: resource.attributes.label ?? resource.id,
    currentStatus: resource.attributes.current_status ?? 'UNKNOWN',
    latitude: resource.attributes.latitude ?? null,
    longitude: resource.attributes.longitude ?? null,
    updatedAt: resource.attributes.updated_at ?? null,
    bearing: resource.attributes.bearing,
    directionId: resource.attributes.direction_id,
    speed: resource.attributes.speed,
    route: mapRoute(routeResource),
    trip: mapTrip(tripResource),
    stop: mapStop(stopResource),
  };
};

export const mapRouteResource = (resource: RouteResource): RouteSummary => ({
  id: resource.id,
  longName: firstNonEmpty(resource.attributes.long_name, resource.id),
  shortName: firstNonEmpty(
    resource.attributes.short_name,
    resource.id,
    resource.attributes.long_name,
  ),
  color: resource.attributes.color,
});

export const mapTripResource = (
  resource: TripResource,
  routeId?: string | null,
): TripSummary => ({
  id: resource.id,
  headsign: resource.attributes.headsign ?? resource.attributes.name ?? resource.id,
  name: resource.attributes.name,
  routeId: routeId ?? null,
});
