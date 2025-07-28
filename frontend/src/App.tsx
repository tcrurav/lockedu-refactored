import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { Flex, MantineProvider } from '@mantine/core';
import RequireAuth from './components/RequireAuth/RequireAuth';
import { AuthProvider } from './context/auth/AuthContext';
import Home from './pages/Home.page';
import Login from './pages/Login.page';
import { theme } from './theme';

import '@mantine/core/styles.css';
import './App.module.css';

const App: React.FC = () => {
  return (
    <MantineProvider theme={theme}>
      <Router>
        <AuthProvider>
          <Routes>
            {/* public route for login */}
            <Route path="/" element={<Login />} />

            {/* general protected route for home */}
            <Route
              path="/perfil"
              element={
                <RequireAuth>
                  <Home />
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
