import { useMemo, useState, type PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { CssBaseline, ThemeProvider, type PaletteMode } from '@mui/material';
import { Provider } from 'react-redux';

import { ColorModeContext } from '@/app/providers/ColorModeContext';
import { useAppSelector } from '@/app/store/hooks';
import { store } from '@/app/store/store';
import { createAppTheme } from '@/app/theme/theme';
import { normalizeLanguage } from '@/shared/config/i18n';
import { TenantProvider } from '@/shared/lib/tenant/TenantProvider';

function SessionTenantProvider({ children }: PropsWithChildren) {
  const tenantId = useAppSelector((state) => state.session.mockSession?.tenant.id);

  return <TenantProvider tenantId={tenantId}>{children}</TenantProvider>;
}

function getInitialMode(): PaletteMode {
  const savedMode = window.localStorage.getItem('domovoy-color-mode');
  return savedMode === 'dark' || savedMode === 'light' ? savedMode : 'light';
}

export function AppProviders({ children }: PropsWithChildren) {
  const [mode, setMode] = useState<PaletteMode>(getInitialMode);
  const { i18n } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const theme = useMemo(() => createAppTheme(mode, language), [language, mode]);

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
          <SessionTenantProvider>{children}</SessionTenantProvider>
        </ThemeProvider>
      </ColorModeContext.Provider>
    </Provider>
  );
}
