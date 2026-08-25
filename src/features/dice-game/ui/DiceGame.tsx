'use client';

import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';

import { useDiceGame } from '../model/useDiceGame';
import { ConditionSelector } from './ConditionSelector';
import { HistoryTable } from './HistoryTable';
import { PlayButton } from './PlayButton';
import { ResultCallout } from './ResultCallout';
import { RollDisplay } from './RollDisplay';
import { ThresholdSlider } from './ThresholdSlider';

export const DiceGame = () => {
  const { threshold, condition, lastRound, history, setThreshold, setCondition, play } = useDiceGame();

  return (
    <Container maxWidth={false} sx={{ maxWidth: 740, py: 6 }}>
      <Stack spacing={3} sx={{ alignItems: 'center' }}>
        <ResultCallout round={lastRound} />
        <Stack spacing={3} sx={{ alignItems: 'center', width: '100%', maxWidth: 395 }}>
          <RollDisplay roll={lastRound?.roll ?? null} />
          <ConditionSelector condition={condition} onChange={setCondition} />
          <ThresholdSlider threshold={threshold} onChange={setThreshold} />
          <PlayButton onClick={play} />
        </Stack>
        <HistoryTable history={history} />
      </Stack>
    </Container>
  );
};
