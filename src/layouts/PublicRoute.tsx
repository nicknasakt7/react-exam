import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '../stores/useAuthStore';

export default function PublicOnly() {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  return <Outlet />;
}
