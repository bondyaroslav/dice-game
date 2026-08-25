'use client';

import { useCallback, useReducer } from 'react';

import { DEFAULT_CONDITION, DEFAULT_THRESHOLD, HISTORY_LIMIT } from '../config/constants';
import { isWin } from './rules';
import { rollDice } from '../lib/roll';
import type { Condition, GameRound } from './types';

interface DiceGameState {
  threshold: number;
  condition: Condition;
  lastRound: GameRound | null;
  history: GameRound[];
}

type DiceGameAction =
  | { type: 'SET_THRESHOLD'; threshold: number }
  | { type: 'SET_CONDITION'; condition: Condition }
  | { type: 'ADD_ROUND'; round: GameRound };

const initialState: DiceGameState = {
  threshold: DEFAULT_THRESHOLD,
  condition: DEFAULT_CONDITION,
  lastRound: null,
  history: [],
};

const diceGameReducer = (state: DiceGameState, action: DiceGameAction): DiceGameState => {
  switch (action.type) {
    case 'SET_THRESHOLD':
      return { ...state, threshold: action.threshold };
    case 'SET_CONDITION':
      return { ...state, condition: action.condition };
    case 'ADD_ROUND':
      return {
        ...state,
        lastRound: action.round,
        history: [action.round, ...state.history].slice(0, HISTORY_LIMIT),
      };
    default:
      return state;
  }
};

export interface UseDiceGameResult {
  threshold: number;
  condition: Condition;
  lastRound: GameRound | null;
  history: GameRound[];
  setThreshold: (threshold: number) => void;
  setCondition: (condition: Condition) => void;
  play: () => void;
}

// rng is injectable so tests can make rolls deterministic, mirroring rollDice.
export const useDiceGame = (rng: () => number = Math.random): UseDiceGameResult => {
  const [state, dispatch] = useReducer(diceGameReducer, initialState);

  const setThreshold = useCallback((threshold: number) => {
    dispatch({ type: 'SET_THRESHOLD', threshold });
  }, []);

  const setCondition = useCallback((condition: Condition) => {
    dispatch({ type: 'SET_CONDITION', condition });
  }, []);

  const play = useCallback(() => {
    const roll = rollDice(rng);
    const round: GameRound = {
      id: crypto.randomUUID(),
      threshold: state.threshold,
      condition: state.condition,
      roll,
      isWin: isWin(roll, state.threshold, state.condition),
      createdAt: Date.now(),
    };
    dispatch({ type: 'ADD_ROUND', round });
  }, [rng, state.threshold, state.condition]);

  return {
    threshold: state.threshold,
    condition: state.condition,
    lastRound: state.lastRound,
    history: state.history,
    setThreshold,
    setCondition,
    play,
  };
};
