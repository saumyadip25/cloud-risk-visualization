/**
 * Utility functions for filtering display of node information
 * Note: Filtering now controls what information is displayed on nodes,
 * not which nodes are visible in the graph
 */

import { FilterType } from '../types';

/**
 * Determines if alerts should be shown based on the active filter
 */
export const shouldShowAlerts = (filter: FilterType): boolean => {
  return filter === 'all' || filter === 'alerts';
};

/**
 * Determines if misconfigurations should be shown based on the active filter
 */
export const shouldShowMisconfigs = (filter: FilterType): boolean => {
  return filter === 'all' || filter === 'misconfigurations';
};