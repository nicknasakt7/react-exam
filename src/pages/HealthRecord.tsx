import { Link, useLoaderData, useRevalidator } from 'react-router';
import { type HealthRecordInput } from '../schemas/healthRecordSchema';
import { axiosInstance } from '../config/axios';
import { toast } from 'sonner';

export type Health = { id: string } & HealthRecordInput;
export default function HealthRecord() {
  const healthRecords = useLoaderData<Health[]>();
  console.log('healthRecords SHOW', healthRecords);
  const revalidator = useRevalidator();

  // const user = useAuthStore(state => state.user);

  const onDelete = async (id: string) => {
    try {
      await axiosInstance.delete(`/health-records/${id}`);
      revalidator.revalidate();
      toast.success('Todo deleted');
    } catch (error) {
      console.log('error', error);
      toast.error('Failed to delete');
    }
  };

  return (
    <>
      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Health Records</h1>
            <Link
              to="/health-records/create"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition"
            >
              + สร้างบันทึกใหม่
            </Link>
          </div>
          <div className=" flex justify-between bg-white shadow overflow-hidden sm:rounded-lg ">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Unit
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Note
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
          </div>

          {healthRecords.map(healthRecord => (
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {healthRecord.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {healthRecord.value}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {healthRecord.unit}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {healthRecord.note}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                      <Link
                        to={`/health-records/${healthRecord.id}/edit`}
                        className="text-yellow-600 hover:text-yellow-900"
                      >
                        แก้ไข
                      </Link>
                      <button
                        className="text-red-600 hover:text-red-900"
                        onClick={() => onDelete(healthRecord.id)}
                      >
                        ลบ
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </main>
      <div></div>
    </>
  );
}
