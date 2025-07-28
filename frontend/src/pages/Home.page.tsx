import React from 'react';
import { Text } from '@mantine/core';
import { useAuth } from '@/context/auth/AuthContext';

const Home: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {user.role === 'ADMIN' && <Text>Eres administrador</Text>}
      {user.role === 'TEACHER' && <Text>Eres profesor</Text>}
      {user.role === 'MANAGER' && <Text>Eres manager de incidencias</Text>}
      <button onClick={handleLogout}>logout</button>
    </>
  );
};

export default Home;
