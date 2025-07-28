import React, { useState } from 'react';
import { IconAt, IconHeartFilled, IconKey } from '@tabler/icons-react';
import { motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button, Flex, Image, Input, PasswordInput, Text } from '@mantine/core';
import { useAuth } from '@/context/auth/AuthContext';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { state } = useLocation();
  const [emailValue, setEmailValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async () => {
    setErrorMessage('');

    try {
      await login({
        username: emailValue,
        password: passwordValue,
      });

      if (state?.path) {
        navigate(state.path, { replace: true });
      } else {
        navigate('/perfil');
      }
    } catch (err: any) {
      setErrorMessage(err.message);
    }
  };

  return (
    <>
      <Flex
        w="100vw"
        h="100vh"
        justify="center"
        align="center"
        direction="column"
        style={{ backgroundColor: 'var(--mantine-color-myColor-9)' }}
      >
        <motion.div
          initial={{ x: '-50vw', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <Flex w="100%" h="100%" justify="center" align="center" direction="column" gap="5vh">
            <Flex direction="column" gap="1vh" justify="center" align="center">
              <Image w="80vw" src="/assets/images/logo-login.png" />
              <Text c="#fff">El gestor de armarios de IES El Rincón</Text>
            </Flex>
            <Flex w="80vw" gap="2vh" direction="column" justify="center" align="center">
              <Input
                w="100%"
                size="lg"
                radius="50px"
                placeholder="Tu correo eletrónico"
                leftSection={<IconAt size={16} />}
                onChange={(e) => setEmailValue(e.target.value)}
                required
              />
              <PasswordInput
                size="lg"
                w="100%"
                radius="50px"
                placeholder="Tu contraseña"
                leftSection={<IconKey size={16} />}
                onChange={(e) => setPasswordValue(e.target.value)}
                required
              />
              {errorMessage !== '' && (
                <motion.div
                  initial={{ x: '-10vw', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <Text c="myColor.11">{errorMessage}</Text>
                </motion.div>
              )}
            </Flex>
            <Button
              disabled={emailValue === '' || passwordValue === ''}
              size="lg"
              w="100%"
              radius="50px"
              bg="myColor.4"
              variant="filled"
              onClick={handleLogin}
            >
              Entrar
            </Button>
            <Text pt="3vh" size="sm" c="#fff">
              Hecho con ❤️
            </Text>
          </Flex>
        </motion.div>
      </Flex>
    </>
  );
};

export default Login;
