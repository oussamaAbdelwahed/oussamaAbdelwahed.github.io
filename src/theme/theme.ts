import { createTheme } from '@mui/material/styles';
import { Direction } from '../i18n';

export const createAppTheme = (direction: Direction) =>
  createTheme({
    direction,
    cssVariables: { colorSchemeSelector: 'class' },
    colorSchemes: {
      light: { palette: { primary: { main: '#0f62fe' }, background: { default: '#fafafa' } } },
      dark: {
        palette: {
          primary: { main: '#78a9ff' },
          background: { default: '#0d1117', paper: '#161b22' },
        },
      },
    },
    typography: {
      fontFamily: '"Inter Variable", "Noto Sans Arabic Variable", system-ui, sans-serif',
      h1: { fontSize: 'clamp(2.25rem, 6vw, 3.5rem)', fontWeight: 800, letterSpacing: '-0.03em' },
      h2: { fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em' },
      h3: { fontSize: '1.15rem', fontWeight: 700 },
    },
    shape: { borderRadius: 12 },
  });
