import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';

import { registerSchema, type RegisterInput } from '../schemas/authSchema';
import { axiosInstance } from '../config/axios';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import FieldInput from '../components/FieldInout';

export default function RegisterPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      password: '',
      role: 'DOCTOR',
    },
  });

  const onSubmit = async (data: RegisterInput) => {
    try {
      const res = await axiosInstance.post('/auth/register', data);
      console.log('res.data', res.data);
      toast.success('Your account has been created.Please log in to continue');
      navigate('/auth/login');
    } catch (err) {
      if (err instanceof AxiosError) {
        console.log(err);
        if (err.response?.status === 409) {
          setError('username', { message: 'username already in use' });
          return;
        }
        toast.error(err.response?.data.message ?? 'something went wrong');
        return;
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-300">
      <div className="w-95 rounded-2xl bg-linear-to-b from-slate-100 to-slate-500 shadow-2xl px-8 py-10">
        <h1 className="text-center text-4xl font-bold text-blue-950">
          สมัครสมาชิก
        </h1>
        <form className="mt-5" onSubmit={handleSubmit(onSubmit)}>
          {/* <FieldInput label="Firstname" placeholder="Firstname" /> */}
          {/* <FieldInput label="Lastname" placeholder="Lastname" /> */}
          <FieldInput
            label="Username"
            placeholder="กรอก Username"
            {...register('username')}
            error={errors.username?.message}
          />

          <FieldInput
            label="Password"
            placeholder="กรอก Password"
            type="password"
            {...register('password')}
            error={errors.password?.message}
          />

          {/* <FieldInput
            label="Role"
            placeholder="กรอก role : PATIENT หรือ DOCTOR"
            type="text"
            {...register('role')}
            
            error={errors.role?.message}
          /> */}
          {/* <label className="flex flex-col gap-1 px-4 py-4">เลือกRole</label> */}
          <select
            {...register('role')}
            className="w-70 m-4
          rounded-lg
          px-4 py-2
          bg-gray-100
          shadow-inner
          border border-gray-300
          focus:outline-none
          focus:ring-2 focus:ring-slate-500"
          >
            {' '}
            เลือก Role
            <option value="">Select...</option>
            <option value="A">PATIENT</option>
            <option value="B">DOCTOR</option>
          </select>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 mt-20 rounded-xl
    bg-linear-to-b from-slate-100 to-slate-400
    text-blue-950 text-xl font-bold
    shadow-lg
    flex items-center justify-center gap-2
    transition-all duration-200
    hover:from-slate-200 
    hover:-translate-y-0.5
    disabled:opacity-60"
          >
            {isSubmitting ? (
              <span
                className="
              w-5 h-5 border-2
               border-blue-950 
               border-t-transparent 
               rounded-full animate-spin"
              />
            ) : (
              <span className="flex items-center gap-2">
                สมัครสมาชิก
                <span className="text-lg">→</span>
              </span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
