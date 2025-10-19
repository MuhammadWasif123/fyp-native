import React, { createContext, useContext, useEffect, useState } from 'react';
import api, { setToken, clearToken } from '@api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      // Adjust to your backend route
      const { data } = await api.post('/auth/login', { email, password });
      const token = data?.token;
      const userObj = data?.user;
      if (token) await setToken(token);
      setUser(userObj || { email });
      return { ok: true };
    } catch (e) {
      return { ok: false, error: e?.response?.data || e.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', payload);
      const token = data?.token;
      const userObj = data?.user;
      if (token) await setToken(token);
      setUser(userObj || { email: payload.email });
      return { ok: true };
    } catch (e) {
      return { ok: false, error: e?.response?.data || e.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await clearToken();
    setUser(null);
  };

  const value = { user, loading, login, register, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}