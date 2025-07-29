import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { Flex, MantineProvider } from '@mantine/core';
import RequireAuth from './components/RequireAuth/RequireAuth';
import { AuthProvider, useAuth } from './context/auth/AuthContext';
import Login from './pages/Login.page';
import { theme } from './theme';

import '@mantine/core/styles.css';
import './App.module.css';

import { GeneralHome } from './pages/GeneralHome.page';
import LockersAdminDashboard from './pages/LockersAdminDashboard.page';
import Settings from './pages/Settings.page';
import UsersDashboard from './pages/UsersDashboard.page';

const App: React.FC = () => {
  return (
    <MantineProvider theme={theme}>
      <Router>
        <AuthProvider>
          <Routes>
            {/* public route for login */}
            <Route path="/" element={<Login />} />

            {/* general protected route for all users that will redirect to their respective pages */}
            <Route
              path="/perfil"
              element={
                <RequireAuth>
                  <GeneralHome />
                </RequireAuth>
              }
            />

            {/* specific protected route for admin */}
            <Route
              path="/panel-usuarios"
              element={
                <RequireAuth>
                  <UsersDashboard />
                </RequireAuth>
              }
            />
            <Route
              path="/panel-armarios-admin"
              element={
                <RequireAuth>
                  <LockersAdminDashboard />
                </RequireAuth>
              }
            />

            {/* route for settings */}
            <Route
              path="/configuraciones"
              element={
                <RequireAuth>
                  <Settings />
                </RequireAuth>
              }
            />
          </Routes>
        </AuthProvider>
      </Router>
    </MantineProvider>
  );
};

export default App;
