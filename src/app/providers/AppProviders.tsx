import { useMemo, useState, type PropsWithChildren } from 'react';
import { CssBaseline, ThemeProvider, type PaletteMode } from '@mui/material';
import { Provider } from 'react-redux';

import { ColorModeContext } from '@/app/providers/ColorModeContext';
import { store } from '@/app/store/store';
import { createAppTheme } from '@/app/theme/theme';
import { TenantProvider } from '@/shared/lib/tenant/TenantProvider';

function getInitialMode(): PaletteMode {
  const savedMode = window.localStorage.getItem('domovoy-color-mode');
  return savedMode === 'dark' || savedMode === 'light' ? savedMode : 'light';
}

export function AppProviders({ children }: PropsWithChildren) {
  const [mode, setMode] = useState<PaletteMode>(getInitialMode);
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const colorMode = useMemo(
    () => ({
      mode,
      toggleColorMode: () => {
        setMode((currentMode) => {
          const nextMode = currentMode === 'light' ? 'dark' : 'light';
          window.localStorage.setItem('domovoy-color-mode', nextMode);
          return nextMode;
        });
      },
    }),
    [mode],
  );

  return (
    <Provider store={store}>
      <ColorModeContext.Provider value={colorMode}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <TenantProvider>{children}</TenantProvider>
        </ThemeProvider>
      </ColorModeContext.Provider>
    </Provider>
  );
}
