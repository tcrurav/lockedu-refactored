import { useState } from 'react';
import ApiFetch from '@/utils/api/api.fetch';
import { URLS } from '../../utils/api/url';
import { UpdateDataByIdValues } from '../interfaces/crudInterface';

export const useUpdateLocker = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({
    message: '',
    status: false,
  });

  const updateData = async (id: number, payload: any) => {
    try {
      setLoading(true);
      const result = await ApiFetch.httpPut(URLS.put.updateLocker(id), payload);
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

  const values: UpdateDataByIdValues = {
    error,
    loading,
    updateData,
  };

  return values;
};
