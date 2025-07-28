import { useState } from 'react';
import ApiFetch from '@/utils/api/api.fetch';
import { URLS } from '../../utils/api/url';
import { DeleteDataByIdValues } from '../interfaces/crudInterface';

export const useDeleteLocker = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({
    message: '',
    status: false,
  });

  const deleteData = async (id: number) => {
    try {
      setLoading(true);
      const result = await ApiFetch.httpDelete(URLS.delete.locker(id));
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

  const values: DeleteDataByIdValues = {
    error,
    loading,
    deleteData,
  };

  return values;
};
