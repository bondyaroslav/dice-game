import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';

import { getRollPosition } from '../model/rules';
import type { GameRound } from '../model/types';

export interface ResultCalloutProps {
  round: GameRound | null;
}

export const ResultCallout = ({ round }: ResultCalloutProps) => {
  if (!round) return null;

  const position = getRollPosition(round.roll, round.threshold, round.condition);

  return (
    <Alert
      variant="filled"
      sx={{
        width: "600px"
      }}
      severity={round.isWin ? 'success' : 'error'}
      role="status"
      aria-live="polite"
    >
      <Typography component="span" sx={{ fontWeight: 'bold', display: 'block' }}>
        {round.isWin ? 'You won' : 'You lost'}
      </Typography>
      <Typography component="span" sx={{ display: 'block' }}>
        Number was {position}
      </Typography>
    </Alert>
  );
};
