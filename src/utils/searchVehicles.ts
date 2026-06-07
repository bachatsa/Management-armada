import {VehicleWithRelations} from '../types/mbta.types';

export const matchesVehicleSearch = (
  vehicle: VehicleWithRelations,
  query: string,
): boolean => {
  const keyword = query.trim().toLowerCase();

  if (!keyword) {
    return true;
  }

  const haystack = [
    vehicle.label,
    vehicle.id,
    vehicle.route?.shortName,
    vehicle.route?.longName,
    vehicle.route?.id,
    vehicle.trip?.headsign,
    vehicle.trip?.id,
    vehicle.currentStatus,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return haystack.includes(keyword);
};

export const filterVehiclesBySearch = (
  vehicles: VehicleWithRelations[],
  query: string,
): VehicleWithRelations[] => {
  const keyword = query.trim();

  if (!keyword) {
    return vehicles;
  }

  return vehicles.filter(vehicle => matchesVehicleSearch(vehicle, keyword));
};
