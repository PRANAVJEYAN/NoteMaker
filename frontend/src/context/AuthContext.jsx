import { createContext, useContext, useEffect, useState } from 'react';
import * as authService from '../services/authService';
import { useToast } from '../hooks/useToast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({ user: null, token: null, loading: true });
  const { showToast } = useToast();

  useEffect(() => {
    const token = localStorage.getItem('noteMakerToken');
    const user = localStorage.getItem('noteMakerUser');

    if (token && user) {
      setAuthState({ user: JSON.parse(user), token, loading: false });
    } else {
      setAuthState({ user: null, token: null, loading: false });
    }
  }, []);

  const persistUser = (user, token) => {
    localStorage.setItem('noteMakerToken', token);
    localStorage.setItem('noteMakerUser', JSON.stringify(user));
    setAuthState({ user, token, loading: false });
  };

  const register = async (credentials) => {
    try {
      const response = await authService.register(credentials);
      persistUser(response.data.user, response.data.token);
      showToast('success', response.message);
      window.location.href = '/dashboard';
    } catch (error) {
      showToast('error', error.message || 'Registration failed');
      throw error;
    }
  };

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      persistUser(response.data.user, response.data.token);
      showToast('success', response.message);
      window.location.href = '/dashboard';
    } catch (error) {
      showToast('error', error.message || 'Login failed');
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('noteMakerToken');
    localStorage.removeItem('noteMakerUser');
    setAuthState({ user: null, token: null, loading: false });
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ ...authState, register, login, logout, setAuthState }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
