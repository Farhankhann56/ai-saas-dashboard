import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/authApi';
import { storage } from '../../../lib/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(storage.getUser());
  const [isLoading, setIsLoading] = useState(true);

  // On mount, if a token exists, confirm it's still valid and refresh the
  // cached user — handles the case where the token expired while the tab
  // was closed.
  useEffect(() => {
    const token = storage.getAccessToken();
    if (!token) {
      setIsLoading(false);
      return;
    }

    authApi
      .me()
      .then((response) => {
        setUser(response.data);
        storage.setUser(response.data);
      })
      .catch(() => {
        storage.clearSession();
        setUser(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const login = useCallback(async (credentials) => {
    const response = await authApi.login(credentials);
    storage.setAccessToken(response.data.accessToken);
    storage.setUser(response.data.user);
    setUser(response.data.user);
    return response.data.user;
  }, []);

  const loginAsAdmin = useCallback(async (credentials) => {
    const response = await authApi.adminLogin(credentials);
    storage.setAccessToken(response.data.accessToken);
    storage.setUser(response.data.user);
    setUser(response.data.user);
    return response.data.user;
  }, []);

  const register = useCallback(async (payload) => {
    const response = await authApi.register(payload);
    storage.setAccessToken(response.data.accessToken);
    storage.setUser(response.data.user);
    setUser(response.data.user);
    return response.data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      storage.clearSession();
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      isLoading,
      login,
      loginAsAdmin,
      register,
      logout,
      setUser,
    }),
    [user, isLoading, login, loginAsAdmin, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within an AuthProvider');
  return ctx;
}
