import {useCallback, useMemo, useState} from 'react';
import {useTrips} from '../hooks/useTrips';
import {RouteSummary, TripSummary, VehicleFilters} from '../types/mbta.types';
import {STATUS_LABELS} from './filterConfig';
import {FilterSectionKey} from '../types/filter.types';

export interface ActiveFilterChip {
  id: string;
  label: string;
  sectionKey: 'routeIds' | 'tripIds' | 'statuses';
  value: string;
}

const EMPTY_FILTERS: VehicleFilters = {
  routeIds: [],
  tripIds: [],
  statuses: [],
  searchQuery: '',
};

const pruneTripsByRoutes = (
  tripIds: string[],
  trips: TripSummary[],
  routeIds: string[],
): string[] => {
  if (routeIds.length === 0) {
    return tripIds;
  }

  const validTripIds = new Set(
    trips.filter(t => t.routeId && routeIds.includes(t.routeId)).map(t => t.id),
  );

  return tripIds.filter(id => validTripIds.has(id));
};

export const useVehicleFilters = (routes: RouteSummary[]) => {
  const [draftFilters, setDraftFilters] = useState<VehicleFilters>(EMPTY_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    useState<VehicleFilters>(EMPTY_FILTERS);
  const [panelVisible, setPanelVisible] = useState(false);
  const [activeSection, setActiveSection] =
    useState<FilterSectionKey>('routeIds');

  const tripRouteScope = panelVisible
    ? draftFilters.routeIds
    : appliedFilters.routeIds;

  const tripsQuery = useTrips(tripRouteScope);
  const trips: TripSummary[] = tripsQuery.data ?? [];

  const routeMap = useMemo(
    () => new Map(routes.map(route => [route.id, route])),
    [routes],
  );

  const tripMap = useMemo(
    () => new Map(trips.map(trip => [trip.id, trip])),
    [trips],
  );

  const activeFilterCount = useMemo(() => {
    return (
      appliedFilters.routeIds.length +
      appliedFilters.tripIds.length +
      appliedFilters.statuses.length
    );
  }, [appliedFilters]);

  const activeChips = useMemo((): ActiveFilterChip[] => {
    const chips: ActiveFilterChip[] = [];

    appliedFilters.routeIds.forEach(routeId => {
      const route = routeMap.get(routeId);
      chips.push({
        id: `route-${routeId}`,
        label: route ? route.shortName : routeId,
        sectionKey: 'routeIds',
        value: routeId,
      });
    });

    appliedFilters.tripIds.forEach(tripId => {
      const trip = tripMap.get(tripId);
      chips.push({
        id: `trip-${tripId}`,
        label: trip?.headsign || tripId,
        sectionKey: 'tripIds',
        value: tripId,
      });
    });

    appliedFilters.statuses.forEach(status => {
      chips.push({
        id: `status-${status}`,
        label: STATUS_LABELS[status] ?? status,
        sectionKey: 'statuses',
        value: status,
      });
    });

    return chips;
  }, [appliedFilters, routeMap, tripMap]);

  const openPanel = useCallback(() => {
    setDraftFilters(appliedFilters);
    setActiveSection('routeIds');
    setPanelVisible(true);
  }, [appliedFilters]);

  const closePanel = useCallback(() => {
    setPanelVisible(false);
  }, []);

  const applyFilters = useCallback(() => {
    const prunedTripIds = pruneTripsByRoutes(
      draftFilters.tripIds,
      trips,
      draftFilters.routeIds,
    );

    const normalized: VehicleFilters = {
      routeIds: draftFilters.routeIds,
      tripIds: prunedTripIds,
      statuses: draftFilters.statuses,
      searchQuery: '',
    };

    setAppliedFilters(normalized);
    setDraftFilters(normalized);
    setPanelVisible(false);
  }, [draftFilters, trips]);

  const removeChip = useCallback((chip: ActiveFilterChip) => {
    setAppliedFilters(current => ({
      ...current,
      [chip.sectionKey]: (current[chip.sectionKey] as string[]).filter(
        item => item !== chip.value,
      ),
    }));
  }, []);

  const clearAllFilters = useCallback(() => {
    setAppliedFilters(EMPTY_FILTERS);
    setDraftFilters(EMPTY_FILTERS);
  }, []);

  const clearActiveSection = useCallback(() => {
    setDraftFilters(current => {
      if (activeSection === 'routeIds') {
        return {...current, routeIds: [], tripIds: []};
      }
      return {...current, [activeSection]: []};
    });
  }, [activeSection]);

  const updateDraftSection = useCallback(
    (ids: string[]) => {
      setDraftFilters(current => {
        const next = {...current, [activeSection]: ids};

        if (activeSection === 'routeIds') {
          next.tripIds = pruneTripsByRoutes(current.tripIds, trips, ids);
        }

        return next;
      });
    },
    [activeSection, trips],
  );

  const getSectionSelection = useCallback((): string[] => {
    return draftFilters[activeSection] as string[];
  }, [draftFilters, activeSection]);

  return {
    draftFilters,
    appliedFilters,
    panelVisible,
    activeSection,
    tripsQuery,
    activeFilterCount,
    activeChips,
    setActiveSection,
    openPanel,
    closePanel,
    applyFilters,
    removeChip,
    clearAllFilters,
    clearActiveSection,
    updateDraftSection,
    getSectionSelection,
  };
};
