export type VehicleStatus =
  | 'IN_TRANSIT_TO'
  | 'INCOMING_AT'
  | 'STOPPED_AT'
  | 'PREPARING_TO_LEAVE';

export interface JsonApiResource<TType extends string, TAttributes> {
  id: string;
  type: TType;
  attributes: TAttributes;
  relationships?: Record<
    string,
    {
      data: {id: string; type: string} | null;
    }
  >;
}

export interface JsonApiResponse<TData> {
  data: TData;
  included?: JsonApiResource<string, Record<string, unknown>>[];
  links?: {
    next?: string | null;
    last?: string | null;
    self?: string;
  };
}

export interface VehicleAttributes {
  bearing?: number | null;
  current_status?: VehicleStatus | null;
  current_stop_sequence?: number | null;
  direction_id?: number | null;
  label?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  speed?: number | null;
  updated_at?: string | null;
}

export interface RouteAttributes {
  color?: string | null;
  description?: string | null;
  direction_destinations?: string[] | null;
  direction_names?: string[] | null;
  long_name?: string | null;
  short_name?: string | null;
  text_color?: string | null;
  type?: number | null;
}

export interface TripAttributes {
  bikes_allowed?: number | null;
  block_id?: string | null;
  direction_id?: number | null;
  headsign?: string | null;
  name?: string | null;
  wheelchair_accessible?: number | null;
}

export interface StopAttributes {
  name?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  wheelchair_boarding?: number | null;
}

export type VehicleResource = JsonApiResource<'vehicle', VehicleAttributes>;
export type RouteResource = JsonApiResource<'route', RouteAttributes>;
export type TripResource = JsonApiResource<'trip', TripAttributes>;
export type StopResource = JsonApiResource<'stop', StopAttributes>;

export interface RouteSummary {
  id: string;
  longName: string;
  shortName: string;
  color?: string | null;
}

export interface TripSummary {
  id: string;
  headsign: string;
  name?: string | null;
  routeId?: string | null;
}

export interface StopSummary {
  id: string;
  name: string;
}

export interface VehicleWithRelations {
  id: string;
  label: string;
  currentStatus: string;
  latitude: number | null;
  longitude: number | null;
  updatedAt: string | null;
  bearing?: number | null;
  directionId?: number | null;
  speed?: number | null;
  route?: RouteSummary | null;
  trip?: TripSummary | null;
  stop?: StopSummary | null;
}

export interface ApiVehicleFilters {
  routeIds: string[];
  tripIds: string[];
  statuses: VehicleStatus[];
}

export interface VehicleFilters extends ApiVehicleFilters {
  searchQuery: string;
}

export interface PaginatedVehiclesResult {
  vehicles: VehicleWithRelations[];
  hasMore: boolean;
  offset: number;
}
