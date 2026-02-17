import { Link, useNavigate } from 'react-router';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginInput } from '../schemas/authSchema';
import { axiosInstance } from '../config/axios';

import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { useAuthStore } from '../stores/useAuthStore';
import FieldInput from '../components/FieldInout';

export default function LoginPage() {
  const setAuth = useAuthStore(state => state.setAuth);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      const res = await axiosInstance.post('/auth/login', data);

      const user = { userId: res.data.data.user };

      const accessToken = res.data.data.token;
      console.log('accessToken', accessToken);
      setAuth(user.userId, accessToken);
      toast.success('logged in successfully');
      navigate('/health-records');
    } catch (err) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
        return;
      }
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-300">
      <div className="w-95 rounded-2xl bg-linear-to-b from-slate-100 to-slate-500 shadow-2xl px-8 py-10">
        <h1 className="text-center text-4xl font-bold">เข้าสู่ระบบ</h1>
        <p className="flex gap-2 justify-center m-2">
          {' '}
          หรือ{' '}
          <span className="text-blue-700">
            <Link to="/auth/register">สมัครสมาชิกใหม่</Link>
          </span>
        </p>
        <form className="mt-10" onSubmit={handleSubmit(onSubmit)}>
          <FieldInput
            label="Username"
            placeholder="กรอก Username"
            {...register('username')}
            error={errors.username?.message}
          />
          <FieldInput
            label="Password"
            placeholder="กรอก Password"
            {...register('password')}
            type="password"
            error={errors.password?.message}
          />

          <button
            className="w-full py-2 mt-10 rounded-xl bg-linear-to-b from-zinc-100 to-gray-400 text-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 hover:translate-y-0.5 hover:shadow-xl"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="w-5 h-5 border-2 border-blue-950 border-t-transparent rounded-full animate-spin" />
            ) : (
              <span className="flex items-center gap-2">
                เข้าสู่ระบบ <span className="text-lg">→</span>
              </span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
