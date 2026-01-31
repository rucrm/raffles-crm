/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, UserRole } from '../types';
import { users } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // FIX: Handle case where users might be undefined or empty to prevent crash
  // Default to Admin for now, or fallback if imports fail
  const defaultUser = (users && users.length > 0) ? users[0] : { 
    id: 'fallback-admin', 
    name: 'Fallback Admin', 
    email: 'admin@test.com', 
    role: 'admin', 
    department: 'IT', 
    isActive: true 
  } as User;

  const [user, setUser] = useState<User | null>(defaultUser);

  const login = (role: UserRole) => {
    // Find a mock user with the requested role
    const mockUser = users.find(u => u.role === role);
    if (mockUser) {
      setUser(mockUser);
    } else {
      console.error(`No mock user found for role: ${role}`);
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      logout
    }}>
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
