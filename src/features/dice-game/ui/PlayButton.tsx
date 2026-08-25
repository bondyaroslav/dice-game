import Button from '@mui/material/Button';

export interface PlayButtonProps {
  onClick: () => void;
}

export const PlayButton = ({ onClick }: PlayButtonProps) => (
  <Button variant="contained" color="secondary" onClick={onClick} sx={{ width: '100%', height: 52 }}>
    Play
  </Button>
);
