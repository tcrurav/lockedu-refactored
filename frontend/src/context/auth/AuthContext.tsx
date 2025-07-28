import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '@/hooks/auth/useLocalStorage';
import ApiFetch from '@/utils/api/api.fetch';
import { URLS } from '@/utils/api/url';

interface AuthContextType {
  user: any | null;
  login: (payload: Record<string, unknown>) => Promise<void>;
  logout: () => void;
  setUser: React.Dispatch<React.SetStateAction<any | null>>;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

function useAuthInternal(): AuthContextType {
  const [user, setUser] = React.useState<any | null>(null);
  const { setItem, removeItem } = useLocalStorage();
  const navigate = useNavigate();

  const addUser = React.useCallback(
    (result: any) => {
      setUser(result.user);
      setItem('user', JSON.stringify(result.user));
      setItem('jwtToken', result.access_token || '');
    },
    [setItem]
  );

  const login = React.useCallback(
    async (payload: any) => {
      try {
        const response = await ApiFetch.httpPost(URLS.post.signin, payload, false);
        if (response?.access_token) {
          addUser(response);
          navigate('/perfil');
          return response;
        } else {
          throw new Error('Credenciales incorrectas.');
        }
      } catch (error) {
        console.error('Login error:', error);
        throw error;
      }
    },
    [addUser]
  );

  const logout = React.useCallback(() => {
    setUser(null);
    removeItem('user');
    removeItem('jwtToken');
    navigate('/');
  }, [removeItem]);

  return { user, login, logout, setUser };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const auth = useAuthInternal();

  const value = React.useMemo(() => auth, [auth.user, auth.login, auth.logout, auth.setUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
