import { Link, useNavigate } from 'react-router';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  healthRecordSchema,
  type HealthRecordInput,
} from '../schemas/healthRecordSchema';
import { axiosInstance } from '../config/axios';
import { toast } from 'sonner';

export default function CreateHealthRecordPage() {
  // const revalidator = useRevalidator();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(healthRecordSchema),
    defaultValues: {
      type: '',
      value: '',
      unit: '',
      note: '',
    },
  });

  const onSubmit = async (data: HealthRecordInput) => {
    try {
      //reset ค่าในช่องinput
      await axiosInstance.post('/health-records', data); //fetch api
      toast.success('create todo successfully');
      // revalidator.revalidate(); //reload data
      navigate('/health-records');
    } catch (error) {
      console.log('error', error);
      toast.error('something went wrong');
    }
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-300">
      <div>สร้างบันทึกสุขภาพใหม่</div>

      <form
        className="w-95 rounded-2xl bg-linear-to-b from-slate-100 to-slate-500 shadow-2xl px-8 py-10"
        onSubmit={handleSubmit(onSubmit)}
      >
        <label htmlFor="">ประเภท (Type)</label>
        <input type="text" className="border w-full" {...register('type')} />
        {errors.type && <p className=" text-red-500">{errors.type.message}</p>}

        <label htmlFor="">ค่า (Value)</label>
        <input type="text" className="border w-full" {...register('value')} />
        {errors.value && (
          <p className=" text-red-500">{errors.value.message}</p>
        )}

        <label htmlFor="">หน่วย (Unit)</label>
        <input type="text" className="border w-full" {...register('unit')} />
        {errors.unit && <p className=" text-red-500">{errors.unit.message}</p>}

        <label htmlFor="">หมายเหตุ (Note)</label>
        <input type="text" className="border w-full" {...register('note')} />
        {errors.note && <p className=" text-red-500">{errors.note.message}</p>}

        <div className="flex justify-end gap-4">
          <button className="border-gray-500 rounded">
            <Link to="/health-records">ยกเลิก</Link>
          </button>
          <button
            className="bg-blue-500 rounded px-2 py-1"
            disabled={isSubmitting}
          >
            {' '}
            {isSubmitting ? 'บันทึก...' : 'บันทึก'}
          </button>
        </div>
      </form>
    </div>
  );
}
