import { Outlet, useNavigation } from 'react-router';
import Header from './Header';
import LoadingPage from '../components/LoadingPage';

export default function Mainlayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';
  return (
    <div className="min-h-screen">
      <Header />
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-sm">
          <LoadingPage />
        </div>
      )}

      <Outlet />
    </div>
  );
}
