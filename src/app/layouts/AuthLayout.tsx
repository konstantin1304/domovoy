import type { PropsWithChildren } from 'react';
import { DarkModeRounded, LightModeRounded } from '@mui/icons-material';
import { Box, IconButton, Tooltip } from '@mui/material';

import { useColorMode } from '@/app/providers/ColorModeContext';

export function AuthLayout({ children }: PropsWithChildren) {
  const { mode, toggleColorMode } = useColorMode();

  return (
    <Box className="auth-layout">
      <Box className="auth-layout__canvas">
        <Box className="auth-layout__topbar">
          <a className="brand-mark" href="/login" aria-label="Domovoy home">
            <span className="brand-mark__symbol">d</span>
            <span>domovoy</span>
          </a>
          <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
            <IconButton onClick={toggleColorMode} aria-label="Toggle color mode">
              {mode === 'light' ? <DarkModeRounded /> : <LightModeRounded />}
            </IconButton>
          </Tooltip>
        </Box>
        {children}
        <Box className="auth-layout__footer">A calmer way to care for the place you call home.</Box>
      </Box>
      <Box className="auth-layout__visual" aria-hidden="true">
        <div className="auth-layout__visual-content">
          <span className="eyebrow">GOOD NEIGHBOURS. WELL-RUN HOMES.</span>
          <h1>
            Home is better
            <br />
            when it’s in good hands.
          </h1>
          <p>
            One thoughtful place for the people, properties, and details that keep a community
            thriving.
          </p>
          <div className="auth-layout__visual-note">
            <span className="status-dot" /> Made for the rhythm of real communities
          </div>
        </div>
        <div className="auth-layout__orbit auth-layout__orbit--one" />
        <div className="auth-layout__orbit auth-layout__orbit--two" />
      </Box>
    </Box>
  );
}
