import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';

import {
  MAX_THRESHOLD,
  MIN_THRESHOLD,
  THRESHOLD_MARK_STEP,
  THRESHOLD_STEP,
} from '../config/constants';

export interface ThresholdSliderProps {
  threshold: number;
  onChange: (threshold: number) => void;
}

const marks = Array.from(
  { length: (MAX_THRESHOLD - MIN_THRESHOLD) / THRESHOLD_MARK_STEP + 1 },
  (_, index) => ({ value: MIN_THRESHOLD + index * THRESHOLD_MARK_STEP }),
);

export const ThresholdSlider = ({ threshold, onChange }: ThresholdSliderProps) => (
  <Box sx={{ width: '100%' }}>
    <Slider
      aria-label="Threshold"
      color="secondary"
      value={threshold}
      onChange={(_, value) => onChange(value as number)}
      min={MIN_THRESHOLD}
      max={MAX_THRESHOLD}
      step={THRESHOLD_STEP}
      marks={marks}
      valueLabelDisplay="on"
    />
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
      <Typography variant="caption" color="text.secondary">
        {MIN_THRESHOLD}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {MAX_THRESHOLD}
      </Typography>
    </Box>
  </Box>
);
