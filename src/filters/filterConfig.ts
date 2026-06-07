import {
  FilterOption,
  FilterSectionConfig,
  FilterSectionKey,
} from '../types/filter.types';
import {RouteSummary, TripSummary, VehicleStatus} from '../types/mbta.types';
import {getRouteDisplayColor} from '../utils/routeColors';

export type {FilterOption, FilterSectionConfig, FilterSectionKey};

export const FILTER_SECTIONS: FilterSectionConfig[] = [
  {
    key: 'routeIds',
    label: 'Rute',
    description: 'Pilih satu atau lebih jalur transit',
    searchPlaceholder: 'Cari nama atau ID rute...',
  },
  {
    key: 'tripIds',
    label: 'Trip',
    description: 'Saring berdasarkan perjalanan aktif',
    searchPlaceholder: 'Cari headsign atau ID trip...',
    dependsOn: 'routeIds',
  },
  {
    key: 'statuses',
    label: 'Status',
    description: 'Filter kondisi kendaraan saat ini',
    searchPlaceholder: 'Cari status...',
  },
];

export const STATUS_OPTIONS: FilterOption[] = [
  {
    id: 'IN_TRANSIT_TO',
    label: 'Menuju Stop',
    subtitle: 'Sedang dalam perjalanan',
  },
  {
    id: 'INCOMING_AT',
    label: 'Mendekati Stop',
    subtitle: 'Akan tiba di perhentian',
  },
  {
    id: 'STOPPED_AT',
    label: 'Berhenti di Stop',
    subtitle: 'Sedang berhenti',
  },
  {
    id: 'PREPARING_TO_LEAVE',
    label: 'Bersiap Berangkat',
    subtitle: 'Akan meninggalkan stop',
  },
];

export const STATUS_LABELS: Record<VehicleStatus, string> = {
  IN_TRANSIT_TO: 'Menuju Stop',
  INCOMING_AT: 'Mendekati Stop',
  STOPPED_AT: 'Berhenti di Stop',
  PREPARING_TO_LEAVE: 'Bersiap Berangkat',
};

export const mapRoutesToOptions = (routes: RouteSummary[]): FilterOption[] =>
  routes.map(route => ({
    id: route.id,
    label: `${route.shortName} · ${route.longName}`,
    subtitle: route.id,
    color: getRouteDisplayColor(route.color, route.id),
  }));

export const mapTripsToOptions = (trips: TripSummary[]): FilterOption[] =>
  trips.map(trip => ({
    id: trip.id,
    label: trip.headsign || trip.name || trip.id,
    subtitle: trip.routeId ? `Rute ${trip.routeId}` : trip.id,
  }));
