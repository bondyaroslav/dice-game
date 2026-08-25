import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

import type { Condition } from '../model/types';

export interface ConditionSelectorProps {
  condition: Condition;
  onChange: (condition: Condition) => void;
}

export const ConditionSelector = ({ condition, onChange }: ConditionSelectorProps) => (
  <RadioGroup
    row
    aria-label="Winning condition"
    name="condition"
    value={condition}
    onChange={(event) => onChange(event.target.value as Condition)}
    sx={{ justifyContent: 'center', gap: 3 }}
  >
    <FormControlLabel
      value="under"
      control={<Radio color="secondary" />}
      label="Under"
      labelPlacement="start"
    />
    <FormControlLabel
      value="over"
      control={<Radio color="secondary" />}
      label="Over"
      labelPlacement="start"
    />
  </RadioGroup>
);
