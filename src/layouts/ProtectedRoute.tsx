import { Navigate } from 'react-router';

import type { ReactNode } from 'react';
import { useAuthStore } from '../stores/useAuthStore';

type ProtectedRouteProps = {
  children: ReactNode;
};
export default function ProtectedeRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  if (!isAuthenticated) return <Navigate to="/auth/login" />;
  return <div>{children}</div>;
}
