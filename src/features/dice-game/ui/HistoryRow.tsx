import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

import type { GameRound } from '../model/types';

export interface HistoryRowProps {
  round: GameRound;
}

const formatTime = (createdAt: number): string =>
  new Date(createdAt).toLocaleTimeString('en-GB', { hour12: false });

const formatGuess = (round: GameRound): string =>
  `${round.condition === 'over' ? 'Over' : 'Under'} ${round.threshold}`;

export const HistoryRow = ({ round }: HistoryRowProps) => (
  <TableRow>
    <TableCell>{formatTime(round.createdAt)}</TableCell>
    <TableCell>{formatGuess(round)}</TableCell>
    <TableCell sx={{ color: round.isWin ? 'success.main' : 'error.main' }}>{round.roll}</TableCell>
  </TableRow>
);
