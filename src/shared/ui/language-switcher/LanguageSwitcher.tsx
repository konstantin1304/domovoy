import { useState } from 'react';
import LanguageRounded from '@mui/icons-material/LanguageRounded';
import { IconButton, Menu, MenuItem, Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { normalizeLanguage, supportedLanguages } from '@/shared/config/i18n';

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation('common');
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const selectedLanguage = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);

  return (
    <>
      <Tooltip title={t('language.label')}>
        <IconButton
          onClick={(event) => setAnchor(event.currentTarget)}
          aria-label={t('language.label')}
          aria-haspopup="menu"
          aria-expanded={Boolean(anchor)}
          size="small"
        >
          <LanguageRounded />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {supportedLanguages.map((language) => (
          <MenuItem
            key={language}
            selected={language === selectedLanguage}
            onClick={() => {
              void i18n.changeLanguage(language);
              setAnchor(null);
            }}
          >
            {t(`language.names.${language}`)}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
