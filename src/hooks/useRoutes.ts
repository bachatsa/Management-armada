import {useQuery} from '@tanstack/react-query';
import {fetchRoutes} from '../api/routes.api';

export const useRoutes = () => {
  return useQuery({
    queryKey: ['routes'],
    queryFn: fetchRoutes,
    staleTime: 1000 * 60 * 10,
  });
};
