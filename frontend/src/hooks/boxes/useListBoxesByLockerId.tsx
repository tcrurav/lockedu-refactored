import { useEffect, useState } from 'react';
import ApiFetch from '@/utils/api/api.fetch';
import { URLS } from '../../utils/api/url';
import { AllDataByForeignIdValues } from '../interfaces/crudInterface';

export const useListBoxesByLockerId = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({
    message: '',
    status: false,
  });

  const refreshData = async (id: number) => {
    try {
      setLoading(true);
      const result = await ApiFetch.httpGet(URLS.get.boxesByLockerId(id));
      setData(result);
    } catch (error) {
      setError({
        message: 'Something went wrong',
        status: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const values: AllDataByForeignIdValues = {
    data,
    error,
    loading,
    refreshData,
    setLoading,
    setError,
  };

  return values;
};
