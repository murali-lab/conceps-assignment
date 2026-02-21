import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const LS_USER_KEY = 'conceps_user';
const LS_AUTH_FLAG = 'isLoggedIn';

function readStoredAuth() {
  try {
    const flag = localStorage.getItem(LS_AUTH_FLAG) === 'true';
    const user = JSON.parse(localStorage.getItem(LS_USER_KEY) || 'null');
    return { isAuthenticated: flag && !!user, user };
  } catch {
    return { isAuthenticated: false, user: null };
  }
}

export function AuthProvider({ children }) {
  const stored = readStoredAuth();
  const [user, setUser] = useState(stored.user);
  const [isAuthenticated, setIsAuthenticated] = useState(stored.isAuthenticated);

  const login = (userData) => {
    const payload = {
      name: userData.name || userData.email?.split('@')[0] || 'User',
      email: userData.email || '',
      role: userData.role || 'Admin',
    };
    localStorage.setItem(LS_AUTH_FLAG, 'true');
    localStorage.setItem(LS_USER_KEY, JSON.stringify(payload));
    setUser(payload);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.setItem(LS_AUTH_FLAG, 'false');
    localStorage.removeItem(LS_USER_KEY);
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
