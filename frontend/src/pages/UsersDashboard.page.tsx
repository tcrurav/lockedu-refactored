import React from 'react';
import { MobileBottomNav } from '@/components/MobileBottomNav/MobileBottomNav';
import { useAuth } from '@/context/auth/AuthContext';

export const UsersDashboard = () => {
  const { user } = useAuth();

  return (
    <>
      <div>UsersDashboard.page. you're logged in as admin!!</div>
      <MobileBottomNav role={user.role} />
    </>
  );
};

export default UsersDashboard;
