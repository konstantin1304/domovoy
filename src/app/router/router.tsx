import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, createHashRouter, Navigate } from 'react-router';

import { AuthLayout } from '@/app/layouts/AuthLayout';
import { ProtectedRoute } from '@/app/router/ProtectedRoute';
import { RouteLoading } from '@/app/router/RouteLoading';
import { AppLayout } from '@/widgets/app-layout/AppLayout';

const LoginPage = lazy(() =>
  import('@/pages/login/LoginPage').then((module) => ({ default: module.LoginPage })),
);
const DashboardPage = lazy(() =>
  import('@/pages/dashboard/DashboardPage').then((module) => ({ default: module.DashboardPage })),
);
const PropertiesPage = lazy(() =>
  import('@/pages/properties/PropertiesPage').then((module) => ({
    default: module.PropertiesPage,
  })),
);
const ResidentsPage = lazy(() =>
  import('@/pages/residents/ResidentsPage').then((module) => ({ default: module.ResidentsPage })),
);
const MeterReadingsPage = lazy(() =>
  import('@/pages/meter-readings/MeterReadingsPage').then((module) => ({
    default: module.MeterReadingsPage,
  })),
);
const PaymentsPage = lazy(() =>
  import('@/pages/payments/PaymentsPage').then((module) => ({ default: module.PaymentsPage })),
);
const SettingsPage = lazy(() =>
  import('@/pages/settings/SettingsPage').then((module) => ({ default: module.SettingsPage })),
);

function lazyPage(page: ReactNode) {
  return <Suspense fallback={<RouteLoading />}>{page}</Suspense>;
}

const createRouter = import.meta.env.MODE === 'github-pages' ? createHashRouter : createBrowserRouter;

export const router = createRouter([
  {
    path: '/login',
    element: <AuthLayout>{lazyPage(<LoginPage />)}</AuthLayout>,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <Navigate to="/dashboard" replace /> },
          { path: '/dashboard', element: lazyPage(<DashboardPage />) },
          { path: '/properties', element: lazyPage(<PropertiesPage />) },
          { path: '/residents', element: lazyPage(<ResidentsPage />) },
          { path: '/meter-readings', element: lazyPage(<MeterReadingsPage />) },
          { path: '/payments', element: lazyPage(<PaymentsPage />) },
          { path: '/settings', element: lazyPage(<SettingsPage />) },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/dashboard" replace /> },
]);
