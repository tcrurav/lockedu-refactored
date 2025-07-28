import { useState } from 'react';
import ApiFetch from '@/utils/api/api.fetch';
import { URLS } from '../../utils/api/url';
import { CreateDataValues } from '../interfaces/crudInterface';

export const useCreateUser = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({
    message: '',
    status: false,
  });

  const createData = async (payload: any) => {
    try {
      setLoading(true);
      const result = await ApiFetch.httpPost(URLS.post.users, payload);
      return result;
    } catch (error) {
      setError({
        message: 'Something went wrong',
        status: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const values: CreateDataValues = {
    error,
    loading,
    createData,
  };

  return values;
};
