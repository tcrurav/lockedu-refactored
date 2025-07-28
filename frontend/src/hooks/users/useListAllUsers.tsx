import { useEffect, useState } from 'react';
import ApiFetch from '@/utils/api/api.fetch';
import { URLS } from '../../utils/api/url';
import { AllDataValues } from '../interfaces/crudInterface';

export const useListAllUsers = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({
    message: '',
    status: false,
  });

  const refreshData = async () => {
    try {
      setLoading(true);
      const result = await ApiFetch.httpGet(URLS.get.users);
      setData(result.data.slice(0, 20)); //create pagination in backend
    } catch (error) {
      setError({
        message: 'Something went wrong',
        status: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const values: AllDataValues = {
    data,
    error,
    loading,
    refreshData,
    setLoading,
    setError,
  };

  return values;
};
