import { RouterProvider } from 'react-router';
import { router } from './routes';
import { Toaster } from 'sonner';
// import { axiosInstance } from './config/axios';
// import { userSchema } from './types/user.type';
// import { useEffect, useState } from 'react';
// import { useAuthStore } from './stores/useAuthStore';

export default function App() {
  // const setAuth = useAuthStore((state) => state.setAuth);
  // const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   const initAuth = async () => {
  //     try {
  //       const res = await axiosInstance.get('/auth/me');
  //       const user = userSchema.parse(res.data.user);
  //       setAuth(user.id,user.accessToken);
  //     } catch (err) {
  //       console.log(err);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };
  //   initAuth();
  // }, []);

  // if (isLoading) return <h1>Loading...</h1>;
  return (
    <>
      <Toaster richColors />
      <RouterProvider router={router} />
    </>
  );
}
