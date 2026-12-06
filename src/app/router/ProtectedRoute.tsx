import { Navigate, Outlet, useLocation } from 'react-router';

import { useAppSelector } from '@/app/store/hooks';

export function ProtectedRoute() {
  const isAuthenticated = useAppSelector((state) => state.session.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
