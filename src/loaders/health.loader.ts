import type { LoaderFunction, LoaderFunctionArgs } from 'react-router';
import { axiosInstance } from '../config/axios';

export const loadRecord: LoaderFunction = async () => {
  const res = await axiosInstance.get('/health-records');
  console.log('res.data====', res.data);
  return res.data.data.healthRecords;
};

export const loadHealthRec = async (args: LoaderFunctionArgs) => {
  const { request } = args;
  const url = new URL(request.url);

  const limit = Number(url.searchParams.get('limit'));

  const page = Number(url.searchParams.get('page'));

  const res = await axiosInstance.get('/health-records', {
    params: {
      page: isNaN(page) ? 1 : page,
      limit: isNaN(limit) ? 10 : limit,
    },
  });
  console.log('res.data', res.data);
  return res.data;
};
