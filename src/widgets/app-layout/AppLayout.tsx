import { useState } from 'react';
import { Outlet } from 'react-router';
import {
  ApartmentRounded,
  DarkModeRounded,
  DashboardRounded,
  ExpandMoreRounded,
  Groups2Rounded,
  LogoutRounded,
  LightModeRounded,
  MenuRounded,
  NotificationsNoneRounded,
  PaymentsRounded,
  SettingsRounded,
  WaterDropRounded,
} from '@mui/icons-material';
import { Avatar, Box, Drawer, IconButton, Tooltip, useMediaQuery, useTheme } from '@mui/material';
import { NavLink, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';

import { useColorMode } from '@/app/providers/ColorModeContext';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { clearSession } from '@/entities/session/model/sessionSlice';
import { clearPersistedMockSession } from '@/entities/session/model/mockSessionStorage';
import { isMockAuthEnabled } from '@/shared/config/mockAuth';
import { LanguageSwitcher } from '@/shared/ui/language-switcher/LanguageSwitcher';

const navigationItems = [
  { label: 'overview', href: '/dashboard', icon: DashboardRounded },
  { label: 'properties', href: '/properties', icon: ApartmentRounded },
  { label: 'residents', href: '/residents', icon: Groups2Rounded },
  { label: 'meterReadings', href: '/meter-readings', icon: WaterDropRounded },
  { label: 'payments', href: '/payments', icon: PaymentsRounded },
  { label: 'settings', href: '/settings', icon: SettingsRounded },
] as const;

function SidebarContents({ tenantName, userEmail }: { tenantName: string; userEmail?: string }) {
  const { t } = useTranslation('common');
  return (
    <>
      <Box className="app-sidebar__brand">
        <a className="brand-mark" href="/dashboard" aria-label={t('brand.dashboard')}>
          <span className="brand-mark__symbol">d</span>
          <span>domovoy</span>
        </a>
      </Box>
      <Box className="app-sidebar__label">{t('workspace.title')}</Box>
      <Box component="nav" className="app-sidebar__nav" aria-label={t('navigation.main')}>
        {navigationItems.map(({ label, href, icon: Icon }) => (
          <NavLink key={href} to={href}>
            <Icon sx={{ fontSize: 19 }} />
            <span>{t(`sections.${label}`)}</span>
          </NavLink>
        ))}
      </Box>
      <Box className="app-sidebar__tenant" sx={{ borderColor: 'divider' }}>
        <Box className="app-sidebar__tenant-icon">
          <ApartmentRounded sx={{ fontSize: 18 }} />
        </Box>
        <Box className="app-sidebar__tenant-copy">
          <strong>{tenantName}</strong>
          <span>{userEmail ?? t('workspace.chooseProperty')}</span>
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
  const { t } = useTranslation(['common', 'navigation']);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const mockSession = useAppSelector((state) => state.session.mockSession);
  const tenantName =
    mockSession?.tenant.id === 'mock-tenant'
      ? t('workspace.demoTenant')
      : (mockSession?.tenant.name ?? t('workspace.defaultName'));

  function handleLogout() {
    clearPersistedMockSession();
    dispatch(clearSession());
    navigate('/login', { replace: true });
  }

  return (
    <Box className="app-shell">
      {isDesktop ? (
        <Box
          component="aside"
          className="app-sidebar"
          sx={{ borderColor: 'divider', bgcolor: 'background.paper' }}
        >
          <SidebarContents tenantName={tenantName} userEmail={mockSession?.user.email} />
        </Box>
      ) : (
        <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
          <Box
            className="app-sidebar"
            sx={{ height: '100%', borderColor: 'divider', bgcolor: 'background.paper' }}
          >
            <SidebarContents tenantName={tenantName} userEmail={mockSession?.user.email} />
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
              <IconButton onClick={() => setMobileOpen(true)} aria-label={t('navigation.open')}>
                <MenuRounded />
              </IconButton>
            )}
            <span className="app-topbar__greeting">{t('navigation:greeting')}</span>
          </Box>
          <Box className="app-topbar__right">
            <LanguageSwitcher />
            <Tooltip
              title={t('theme.switchTo', {
                mode: t(`theme.${mode === 'light' ? 'dark' : 'light'}`),
              })}
            >
              <IconButton onClick={toggleColorMode} aria-label={t('theme.toggle')} size="small">
                {mode === 'light' ? <DarkModeRounded /> : <LightModeRounded />}
              </IconButton>
            </Tooltip>
            <IconButton aria-label={t('actions.notifications')} size="small">
              <NotificationsNoneRounded />
            </IconButton>
            {isMockAuthEnabled() && mockSession && (
              <Tooltip title={t('actions.signOutMock')}>
                <IconButton onClick={handleLogout} aria-label={t('actions.signOut')} size="small">
                  <LogoutRounded />
                </IconButton>
              </Tooltip>
            )}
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
              {mockSession?.user.displayName.slice(0, 2).toUpperCase() ?? 'DM'}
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
