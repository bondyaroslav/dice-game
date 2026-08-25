import { MAX_ROLL, MIN_ROLL } from '../config/constants';
import type { Condition } from './types';

export const isWin = (roll: number, threshold: number, condition: Condition): boolean =>
  condition === 'over' ? roll > threshold : roll < threshold;

// Win chance in % shown near the threshold control. Clamped because the
// threshold slider's range (0-100) extends one step below MIN_ROLL, which
// would otherwise push the 'under' branch to -1 at threshold=0.
export const getWinChance = (threshold: number, condition: Condition): number => {
  const rawChance = condition === 'over' ? MAX_ROLL - threshold : threshold - MIN_ROLL;
  return Math.min(100, Math.max(0, rawChance));
};

// Where the roll landed relative to the threshold, regardless of win/loss.
// On a tie (roll === threshold, always a loss) the direction is decided by
// which side the condition needed: 'over' wanted a strictly higher roll, so
// an equal roll reads as having landed too low, and vice versa for 'under'.
export const getRollPosition = (
  roll: number,
  threshold: number,
  condition: Condition,
): 'higher' | 'lower' => {
  if (roll > threshold) return 'higher';
  if (roll < threshold) return 'lower';
  return condition === 'over' ? 'lower' : 'higher';
};
