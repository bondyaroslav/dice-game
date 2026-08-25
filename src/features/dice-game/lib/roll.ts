import { MAX_ROLL, MIN_ROLL } from '../config/constants';

export const rollDice = (rng: () => number = Math.random): number =>
  Math.floor(rng() * MAX_ROLL) + MIN_ROLL;
