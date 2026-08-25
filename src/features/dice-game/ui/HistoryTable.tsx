import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import type { GameRound } from '../model/types';
import { HistoryRow } from './HistoryRow';

export interface HistoryTableProps {
  history: GameRound[];
}

export const HistoryTable = ({ history }: HistoryTableProps) => {
  if (history.length === 0) return null;

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell sx={{ color: 'text.secondary' }}>Time</TableCell>
          <TableCell sx={{ color: 'text.secondary' }}>Guess</TableCell>
          <TableCell sx={{ color: 'text.secondary' }}>Result</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {history.map((round) => (
          <HistoryRow key={round.id} round={round} />
        ))}
      </TableBody>
    </Table>
  );
};
