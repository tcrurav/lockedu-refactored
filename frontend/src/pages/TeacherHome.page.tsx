import React from 'react';
import { Text } from '@mantine/core';
import { MobileBottomNav } from '@/components/MobileBottomNav/MobileBottomNav';
import { useAuth } from '@/context/auth/AuthContext';

const TeacherHome: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <MobileBottomNav role={user.role} />
    </>
  );
};

export default TeacherHome;
