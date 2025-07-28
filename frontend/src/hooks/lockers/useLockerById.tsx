﻿import { useState } from 'react';
import ApiFetch from '@/utils/api/api.fetch';
import { URLS } from '../../utils/api/url';
import { DataByIdValues } from '../interfaces/crudInterface';

export const useLockerById = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({
    message: '',
    status: false,
  });

  const getDataById = async (id: number) => {
    try {
      setLoading(true);
      const result = await ApiFetch.httpGet(URLS.get.lockerById(id));
      setData(result);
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

  const values: DataByIdValues = {
    data,
    error,
    loading,
    getDataById,
    setLoading,
    setError,
  };

  return values;
};
