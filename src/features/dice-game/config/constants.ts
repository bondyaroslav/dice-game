import type { Condition } from '../model/types';

export const MIN_ROLL = 1;
export const MAX_ROLL = 100;
export const HISTORY_LIMIT = 10;

// Threshold range starts at 0 (per design), one below MIN_ROLL, so a 0% win
// chance is reachable at both ends of the slider.
export const MIN_THRESHOLD = 0;
export const MAX_THRESHOLD = 100;
export const THRESHOLD_STEP = 1;
export const THRESHOLD_MARK_STEP = 20;

export const DEFAULT_THRESHOLD = 20;
export const DEFAULT_CONDITION: Condition = 'under';
