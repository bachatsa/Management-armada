import {useQuery} from '@tanstack/react-query';
import {fetchVehicleById} from '../api/vehicles.api';

export const useVehicleDetail = (vehicleId: string) => {
  return useQuery({
    queryKey: ['vehicle', vehicleId],
    queryFn: () => fetchVehicleById(vehicleId),
    enabled: Boolean(vehicleId),
  });
};
