import { describe, expect, it } from 'vitest';

import { rollDice } from './roll';

describe('rollDice', () => {
  it('returns 1 when rng returns 0', () => {
    expect(rollDice(() => 0)).toBe(1);
  });

  it('returns 100 when rng returns 0.999...', () => {
    expect(rollDice(() => 0.999999)).toBe(100);
  });
});
