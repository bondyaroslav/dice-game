import { describe, expect, it } from 'vitest';

import { getRollPosition, getWinChance, isWin } from './rules';

describe('isWin', () => {
  it('over: wins when roll is strictly greater than threshold', () => {
    expect(isWin(51, 50, 'over')).toBe(true);
  });

  it('over: loses when roll equals threshold', () => {
    expect(isWin(50, 50, 'over')).toBe(false);
  });

  it('over: loses when roll is less than threshold', () => {
    expect(isWin(49, 50, 'over')).toBe(false);
  });

  it('under: wins when roll is strictly less than threshold', () => {
    expect(isWin(49, 50, 'under')).toBe(true);
  });

  it('under: loses when roll equals threshold', () => {
    expect(isWin(50, 50, 'under')).toBe(false);
  });

  it('under: loses when roll is greater than threshold', () => {
    expect(isWin(51, 50, 'under')).toBe(false);
  });
});

describe('getWinChance', () => {
  it('over: chance shrinks as threshold rises', () => {
    expect(getWinChance(0, 'over')).toBe(100);
    expect(getWinChance(100, 'over')).toBe(0);
  });

  it('under: chance grows as threshold rises', () => {
    expect(getWinChance(1, 'under')).toBe(0);
    expect(getWinChance(100, 'under')).toBe(99);
  });

  it('under: clamps to 0 instead of going negative at threshold=0', () => {
    expect(getWinChance(0, 'under')).toBe(0);
  });
});

describe('getRollPosition', () => {
  it('reports higher when roll is above the threshold', () => {
    expect(getRollPosition(60, 50, 'over')).toBe('higher');
    expect(getRollPosition(60, 50, 'under')).toBe('higher');
  });

  it('reports lower when roll is below the threshold', () => {
    expect(getRollPosition(40, 50, 'over')).toBe('lower');
    expect(getRollPosition(40, 50, 'under')).toBe('lower');
  });

  it('on a tie, breaks by condition since equalling the threshold never wins', () => {
    expect(getRollPosition(50, 50, 'over')).toBe('lower');
    expect(getRollPosition(50, 50, 'under')).toBe('higher');
  });
});
