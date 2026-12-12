import { createTheme, type PaletteMode } from '@mui/material';
import { enUS, ruRU, ukUA } from '@mui/material/locale';

import type { SupportedLanguage } from '@/shared/config/i18n/languages';

const muiLocales = { ru: ruRU, uk: ukUA, en: enUS };

export function createAppTheme(mode: PaletteMode, language: SupportedLanguage = 'ru') {
  return createTheme(
    {
      palette: {
        mode,
        primary: { main: mode === 'light' ? '#26735f' : '#79c9ad', contrastText: '#ffffff' },
        secondary: { main: '#c18b57' },
        background: {
          default: mode === 'light' ? '#f4f6f4' : '#111a17',
          paper: mode === 'light' ? '#ffffff' : '#1a2521',
        },
        text: { primary: mode === 'light' ? '#1c2924' : '#edf4f0', secondary: '#718078' },
        divider: mode === 'light' ? '#e7ece8' : '#314039',
        success: { main: '#438b6c' },
        warning: { main: '#c18b57' },
      },
      shape: { borderRadius: 16 },
      typography: {
        fontFamily: '"DM Sans", sans-serif',
        h1: { fontFamily: '"Manrope", sans-serif', fontWeight: 700, letterSpacing: '-0.04em' },
        h2: { fontFamily: '"Manrope", sans-serif', fontWeight: 700, letterSpacing: '-0.035em' },
        h3: { fontFamily: '"Manrope", sans-serif', fontWeight: 700, letterSpacing: '-0.03em' },
        h4: { fontFamily: '"Manrope", sans-serif', fontWeight: 700, letterSpacing: '-0.025em' },
        h5: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
        h6: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
        button: { fontWeight: 600, textTransform: 'none' },
      },
      components: {
        MuiButton: { styleOverrides: { root: { borderRadius: 12, boxShadow: 'none' } } },
        MuiCard: {
          styleOverrides: {
            root: {
              border: `1px solid ${mode === 'light' ? '#e7ece8' : '#314039'}`,
              boxShadow: 'none',
              backgroundImage: 'none',
            },
          },
        },
        MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 12 } } },
      },
    },
    muiLocales[language],
  );
}
