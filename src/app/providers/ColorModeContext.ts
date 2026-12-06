import { createContext, useContext } from 'react';
import type { PaletteMode } from '@mui/material';

export type ColorModeContextValue = {
  mode: PaletteMode;
  toggleColorMode: () => void;
};

export const ColorModeContext = createContext<ColorModeContextValue | undefined>(undefined);

export function useColorMode(): ColorModeContextValue {
  const value = useContext(ColorModeContext);

  if (!value) {
    throw new Error('useColorMode must be used inside AppProviders.');
  }

  return value;
}
