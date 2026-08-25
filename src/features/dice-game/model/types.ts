export type Condition = 'over' | 'under';

export interface GameRound {
  id: string;
  threshold: number;
  condition: Condition;
  roll: number;
  isWin: boolean;
  createdAt: number;
}
