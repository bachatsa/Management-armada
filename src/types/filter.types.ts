export interface FilterOption {
  id: string;
  label: string;
  subtitle?: string;
  color?: string;
}

export type FilterSectionKey = 'routeIds' | 'tripIds' | 'statuses';

export interface FilterSectionConfig {
  key: FilterSectionKey;
  label: string;
  description: string;
  searchPlaceholder: string;
  dependsOn?: FilterSectionKey;
}
