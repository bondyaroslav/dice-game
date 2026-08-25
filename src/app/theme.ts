import { alertClasses } from '@mui/material/Alert';
import { createTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    rollDisplay: CSSProperties;
  }

  interface TypographyVariantsOptions {
    rollDisplay?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    rollDisplay: true;
  }
}

// Custom brand red for the loss banner — has no equivalent MUI palette swatch,
// unlike every other color in this design (see README "Припущення").
const LOSS_BANNER_BACKGROUND = '#C0392B';

export const theme = createTheme({
  shape: {
    borderRadius: 4,
  },
  typography: {
    fontFamily: 'var(--font-roboto), Roboto, Arial, sans-serif',
    rollDisplay: {
      fontSize: '8.75rem',
      fontWeight: 300,
      lineHeight: 1,
    },
  },
  components: {
    MuiAlert: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 0,
          [`&.${alertClasses.filled}.${alertClasses.colorSuccess}`]: {
            backgroundColor: theme.palette.success.dark,
          },
          [`&.${alertClasses.filled}.${alertClasses.colorError}`]: {
            backgroundColor: LOSS_BANNER_BACKGROUND,
          },
        }),
      },
    },
    MuiRadio: {
      styleOverrides: {
        colorSecondary: ({ theme }) => ({
          '&.Mui-checked': {
            color: theme.palette.secondary.dark,
          },
        }),
      },
    },
  },
});
