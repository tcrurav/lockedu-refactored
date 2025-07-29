import React from 'react';
import { MobileBottomNav } from '@/components/MobileBottomNav/MobileBottomNav';
import { useAuth } from '@/context/auth/AuthContext';

const Settings: React.FC = () => {
  const { user } = useAuth();

  return (
    <>
      <h1>General Settings Page</h1>
      <MobileBottomNav role={user.role} />
    </>
  );
};

export default Settings;
