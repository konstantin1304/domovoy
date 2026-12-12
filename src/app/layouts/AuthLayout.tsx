import type { PropsWithChildren } from 'react';
import { DarkModeRounded, LightModeRounded } from '@mui/icons-material';
import { Box, IconButton, Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { useColorMode } from '@/app/providers/ColorModeContext';
import { LanguageSwitcher } from '@/shared/ui/language-switcher/LanguageSwitcher';

export function AuthLayout({ children }: PropsWithChildren) {
  const { mode, toggleColorMode } = useColorMode();
  const { t } = useTranslation(['auth', 'common']);

  return (
    <Box className="auth-layout">
      <Box className="auth-layout__canvas">
        <Box className="auth-layout__topbar">
          <a className="brand-mark" href="/login" aria-label={t('common:brand.home')}>
            <span className="brand-mark__symbol">d</span>
            <span>domovoy</span>
          </a>
          <LanguageSwitcher />
          <Tooltip
            title={t('common:theme.switchTo', {
              mode: t(`common:theme.${mode === 'light' ? 'dark' : 'light'}`),
            })}
          >
            <IconButton onClick={toggleColorMode} aria-label={t('common:theme.toggle')}>
              {mode === 'light' ? <DarkModeRounded /> : <LightModeRounded />}
            </IconButton>
          </Tooltip>
        </Box>
        {children}
        <Box className="auth-layout__footer">{t('auth:layout.footer')}</Box>
      </Box>
      <Box className="auth-layout__visual" aria-hidden="true">
        <div className="auth-layout__visual-content">
          <span className="eyebrow">{t('auth:layout.eyebrow')}</span>
          <h1>
            {t('auth:layout.heroLead')}
            <br />
            {t('auth:layout.heroTail')}
          </h1>
          <p>{t('auth:layout.description')}</p>
          <div className="auth-layout__visual-note">
            <span className="status-dot" /> {t('auth:layout.note')}
          </div>
        </div>
        <div className="auth-layout__orbit auth-layout__orbit--one" />
        <div className="auth-layout__orbit auth-layout__orbit--two" />
      </Box>
    </Box>
  );
}
