import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('garden_user')); } catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('garden_token', data.token);
    localStorage.setItem('garden_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };
  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('garden_token', data.token);
    localStorage.setItem('garden_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };
  const logout = () => {
    localStorage.removeItem('garden_token');
    localStorage.removeItem('garden_user');
    setUser(null);
  };
  useEffect(() => {
    const token = localStorage.getItem('garden_token');
    if (!token) return;
    setLoading(true);
    api.get('/auth/me').then(({data}) => {
      setUser(data.user);
      localStorage.setItem('garden_user', JSON.stringify(data.user));
    }).catch(logout).finally(() => setLoading(false));
  }, []);
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
