import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/auth/AuthContext';

export const GeneralHome = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      navigate('/panel-usuarios', { replace: true });
    } else if (user?.role === 'TEACHER') {
      navigate('/panel-profesor', { replace: true });
    } else {
      // Optional: Handle unknown role or fallback
      navigate('/not-authorized', { replace: true });
    }
  }, [user, navigate]);

  return null;
};
