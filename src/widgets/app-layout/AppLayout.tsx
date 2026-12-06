import { useState } from 'react';
import { Outlet } from 'react-router';
import {
  ApartmentRounded,
  DarkModeRounded,
  DashboardRounded,
  ExpandMoreRounded,
  Groups2Rounded,
  LightModeRounded,
  MenuRounded,
  NotificationsNoneRounded,
  PaymentsRounded,
  SettingsRounded,
  WaterDropRounded,
} from '@mui/icons-material';
import { Avatar, Box, Drawer, IconButton, Tooltip, useMediaQuery, useTheme } from '@mui/material';
import { NavLink } from 'react-router';

import { useColorMode } from '@/app/providers/ColorModeContext';

const navigationItems = [
  { label: 'Overview', href: '/dashboard', icon: DashboardRounded },
  { label: 'Properties', href: '/properties', icon: ApartmentRounded },
  { label: 'Residents', href: '/residents', icon: Groups2Rounded },
  { label: 'Meter readings', href: '/meter-readings', icon: WaterDropRounded },
  { label: 'Payments', href: '/payments', icon: PaymentsRounded },
  { label: 'Settings', href: '/settings', icon: SettingsRounded },
];

function SidebarContents() {
  return (
    <>
      <Box className="app-sidebar__brand">
        <a className="brand-mark" href="/dashboard" aria-label="Domovoy dashboard">
          <span className="brand-mark__symbol">d</span>
          <span>domovoy</span>
        </a>
      </Box>
      <Box className="app-sidebar__label">Workspace</Box>
      <Box component="nav" className="app-sidebar__nav" aria-label="Main navigation">
        {navigationItems.map(({ label, href, icon: Icon }) => (
          <NavLink key={href} to={href}>
            <Icon sx={{ fontSize: 19 }} />
            <span>{label}</span>
          </NavLink>
        ))}
      </Box>
      <Box className="app-sidebar__tenant" sx={{ borderColor: 'divider' }}>
        <Box className="app-sidebar__tenant-icon">
          <ApartmentRounded sx={{ fontSize: 18 }} />
        </Box>
        <Box className="app-sidebar__tenant-copy">
          <strong>Community workspace</strong>
          <span>Choose a property</span>
        </Box>
        <ExpandMoreRounded sx={{ color: 'text.secondary', fontSize: 17 }} />
      </Box>
    </>
  );
}

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
  const { mode, toggleColorMode } = useColorMode();

  return (
    <Box className="app-shell">
      {isDesktop ? (
        <Box
          component="aside"
          className="app-sidebar"
          sx={{ borderColor: 'divider', bgcolor: 'background.paper' }}
        >
          <SidebarContents />
        </Box>
      ) : (
        <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
          <Box
            className="app-sidebar"
            sx={{ height: '100%', borderColor: 'divider', bgcolor: 'background.paper' }}
          >
            <SidebarContents />
          </Box>
        </Drawer>
      )}
      <Box className="app-main">
        <Box
          component="header"
          className="app-topbar"
          sx={{ borderColor: 'divider', bgcolor: 'background.paper' }}
        >
          <Box className="app-topbar__left">
            {!isDesktop && (
              <IconButton onClick={() => setMobileOpen(true)} aria-label="Open navigation">
                <MenuRounded />
              </IconButton>
            )}
            <span className="app-topbar__greeting">Your community, at a glance</span>
          </Box>
          <Box className="app-topbar__right">
            <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
              <IconButton onClick={toggleColorMode} aria-label="Toggle color mode" size="small">
                {mode === 'light' ? <DarkModeRounded /> : <LightModeRounded />}
              </IconButton>
            </Tooltip>
            <IconButton aria-label="Notifications" size="small">
              <NotificationsNoneRounded />
            </IconButton>
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: '#dcebe2',
                color: '#326750',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              DM
            </Avatar>
          </Box>
        </Box>
        <Box component="main" className="app-content">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
