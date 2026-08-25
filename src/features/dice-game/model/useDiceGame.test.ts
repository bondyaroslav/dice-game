import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HISTORY_LIMIT } from '../config/constants';
import { useDiceGame } from './useDiceGame';

describe('useDiceGame', () => {
  it('caps history at HISTORY_LIMIT and keeps the newest round on top', () => {
    let counter = 0;
    const rng = () => {
      counter += 1;
      return (counter % 100) / 100;
    };
    const { result } = renderHook(() => useDiceGame(rng));

    for (let i = 0; i < HISTORY_LIMIT + 2; i += 1) {
      act(() => {
        result.current.play();
      });
    }

    expect(result.current.history).toHaveLength(HISTORY_LIMIT);
    expect(result.current.history[0]?.id).toBe(result.current.lastRound?.id);
  });
});
