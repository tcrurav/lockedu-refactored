import React from 'react';
import { MobileBottomNav } from '@/components/MobileBottomNav/MobileBottomNav';
import { useAuth } from '@/context/auth/AuthContext';

export const LockersAdminDashboard = () => {
  const { user } = useAuth();

  return (
    <>
      <div>panel de armarios de admin</div>
      <MobileBottomNav role={user.role} />
    </>
  );
};

export default LockersAdminDashboard;
