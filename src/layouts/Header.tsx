import { Link } from 'react-router';
import { useAuthStore } from '../stores/useAuthStore';

export default function Header() {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const clearAuth = useAuthStore(state => state.clearAuth);
  const user = useAuthStore(state => state.user);
  // const me = useLoaderData<User>();

  // console.log('me', me);
  return (
    <header className="w-full h-16 bg-slate-600 text-white px-24">
      <div className="h-full flex items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <span className="text-xl font-bold">
            <Link to="/">Healthcare System</Link>
          </span>
        </div>

        {isAuthenticated ? (
          <>
            <div>
              <Link to="/health-records">Health Records</Link>
            </div>

            <div>สวัสดี,{user?.username}</div>
            <div className="bg-gray-200 border rounded text-amber-400 p-2">
              {user?.role}
            </div>
            <button
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              onClick={clearAuth}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center gap-4">
              <Link to="/auth/login" className="hover:text-slate-300">
                เข้าสู่ระบบ
              </Link>
              <Link to="/auth/register" className="hover:text-slate-300">
                สมัครสมาชิก
              </Link>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
