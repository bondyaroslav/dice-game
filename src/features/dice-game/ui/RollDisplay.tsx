import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export interface RollDisplayProps {
  roll: number | null;
}

export const RollDisplay = ({ roll }: RollDisplayProps) => (
  <Box
    sx={{
      width: '100%',
      height: 245,
      maxWidth: 395,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      bgcolor: 'grey.100',
    }}
  >
    <Typography variant="rollDisplay" sx={{ color: 'grey.900' }}>
      {roll ?? '—'}
    </Typography>
  </Box>
);
