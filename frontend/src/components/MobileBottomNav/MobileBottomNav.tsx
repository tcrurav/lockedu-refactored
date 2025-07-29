import React, { useState } from 'react';
import {
  IconBell,
  IconCalendarTime,
  IconLock,
  IconLogout,
  IconMessageReport,
  IconReport,
  IconSettings,
  IconUser,
  IconUsers,
} from '@tabler/icons-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Center, Flex, Image, rem, Text, UnstyledButton } from '@mantine/core';
import { useAuth } from '@/context/auth/AuthContext';
import classes from './MobileBottomNav.module.css';

interface MobileBottomNavLinkProps {
  icon: typeof IconUser;
  label: string;
  active?: boolean;
  onClick?(): void;
  to?: string;
}

interface MobileBottomNavProps {
  role: 'ADMIN' | 'TEACHER' | 'MANAGER';
}

const MobileBottomNavLink: React.FC<MobileBottomNavLinkProps> = ({
  icon: Icon,
  label,
  active,
  onClick,
  to,
}) => {
  const navigate = useNavigate();

  return (
    <UnstyledButton
      style={{ width: '33vw' }}
      onClick={() => {
        if (to) navigate(to);
        if (onClick) onClick();
      }}
      className={classes.link}
      data-active={active || undefined}
      aria-label={label}
    >
      <Flex direction="column" align="center">
        <Icon style={{ width: rem(30), height: rem(30) }} stroke={1.5} />
        <Text size="sm" c="#fff">
          {label}
        </Text>
      </Flex>
    </UnstyledButton>
  );
};

const bottomNavDataTeacher = [
  { icon: IconUser, label: 'Perfil', to: '/panel-profesor' },
  { icon: IconCalendarTime, label: 'Reservas', to: '/historial-reservas' },
  { icon: IconBell, label: 'Notificaciones', to: '/notificaciones' },
];

const bottomNavDataAdmin = [
  { icon: IconUsers, label: 'Usuarios', to: '/panel-usuarios' },
  { icon: IconLock, label: 'Armarios', to: '/panel-armarios-admin' },
  { icon: IconSettings, label: 'Configuraciones', to: '/configuraciones' },
];

const bottomNavDataManager = [
  { icon: IconReport, label: 'Incidencias', to: '/incidencias-manager' },
  { icon: IconSettings, label: 'Configuraciones', to: '/configuraciones' },
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ role }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menu, setMenu] = useState(getUserType());

  function getUserType() {
    switch (role) {
      case 'TEACHER':
        return bottomNavDataTeacher;
      case 'ADMIN':
        return bottomNavDataAdmin;
      case 'MANAGER':
        return bottomNavDataManager;
      default:
        return [];
    }
  }

  const activeIndex = menu.findIndex((link) => link.to === location.pathname);

  const iconLinks = menu.map((link, index) => (
    <MobileBottomNavLink
      {...link}
      key={link.label}
      active={index === activeIndex}
      onClick={() => navigate(link.to)}
    />
  ));

  return (
    <Flex style={{ position: 'absolute', bottom: 0, left: 0, zIndex: '10000' }}>
      <Flex
        h="8vh"
        w="100vw"
        align="stretch"
        justify="space-evenly"
        style={{ backgroundColor: 'var(--mantine-color-myColor-4)' }}
      >
        <Flex justify="space-evenly">
          <Flex justify="center" align="center">
            {iconLinks}
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};
