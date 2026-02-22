'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from 'react';
import api from '@/lib/api';
import type { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const token = api.getToken();
    if (!token) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    const res = await api.auth.me();
    if (res.success) {
      setUser(res.content as User);
    } else {
      api.setToken(null);
      setUser(null);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (email: string, password: string) => {
    const res = await api.auth.login(email, password);
    if (res.success) {
      const content = res.content as Record<string, unknown>;
      const token = (content.access_token || content.token) as string | undefined;
      if (token) {
        api.setToken(token);
        // If user data is included in login response, use it directly
        if (content.user) {
          setUser(content.user as User);
        } else {
          await refreshUser();
        }
        return { success: true };
      }
    }
    return {
      success: false,
      error: (!res.success && res.content?.message) || 'Login failed',
    };
  };

  const register = async (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => {
    const res = await api.auth.register(data);
    if (res.success) {
      // Backend may not return a token on register, so log in automatically
      const content = res.content as Record<string, unknown>;
      if (content?.token) {
        api.setToken(content.token as string);
        await refreshUser();
        return { success: true };
      }
      // No token returned — log in with the same credentials
      return login(data.email, data.password);
    }
    return {
      success: false,
      error: (!res.success && res.content?.message) || 'Registration failed',
    };
  };

  const logout = () => {
    api.setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
