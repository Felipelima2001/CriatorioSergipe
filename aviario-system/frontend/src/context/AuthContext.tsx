import { createContext, useEffect, useState } from 'react';
import { login, logout, saveSession, getSessionUser } from '../services/authService';
import type { AuthResponse } from '../types';

interface AuthContextValue {
  isAuthenticated: boolean;
  userName: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
}

export const AuthContext = createContext<AuthContextValue>({
  isAuthenticated: false,
  userName: null,
  signIn: async () => {},
  signOut: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    setUserName(getSessionUser());
  }, []);

  const signIn = async (email: string, password: string) => {
    const response = await login(email, password);
    const data = response.data as AuthResponse;
    saveSession(data.token, data.userName);
    setUserName(data.userName);
  };

  const signOut = () => {
    logout();
    setUserName(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: Boolean(userName),
        userName,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
