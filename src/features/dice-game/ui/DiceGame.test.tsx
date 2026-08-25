import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DiceGame } from './DiceGame';

describe('DiceGame', () => {
  beforeEach(() => {
    // rollDice = floor(rng() * 100) + 1, so 0.99 always rolls 100.
    vi.spyOn(Math, 'random').mockReturnValue(0.99);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('plays a round: set threshold, pick condition, click Play, see result and history', () => {
    render(<DiceGame />);

    fireEvent.click(screen.getByLabelText('Over'));
    fireEvent.change(screen.getByRole('slider', { name: /threshold/i }), {
      target: { value: 100 },
    });

    fireEvent.click(screen.getByRole('button', { name: /play/i }));

    // roll=100, condition='over', threshold=100 -> 100 > 100 is false -> loss
    expect(screen.getByRole('status')).toHaveTextContent('You lost');
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('Over 100')).toBeInTheDocument();
  });
});
