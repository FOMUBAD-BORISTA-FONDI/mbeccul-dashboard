import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const DEMO_USER = { name: 'Admin', email: 'admin@localhost.ac', role: 'Staff Manager' };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const s = localStorage.getItem('mbeccul_user');
    return s ? JSON.parse(s) : null;
  });

  const login = (email, password) => {
    if (email === 'admin@localhost.ac' && password === 'react123') {
      setUser(DEMO_USER);
      localStorage.setItem('mbeccul_user', JSON.stringify(DEMO_USER));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mbeccul_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
