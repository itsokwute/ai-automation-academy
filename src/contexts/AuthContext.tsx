import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, portalKey: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check local storage for mocked session on mount
    const session = localStorage.getItem('nova_agentic_session');
    if (session) {
      // eslint-disable-next-line
      setUser(JSON.parse(session));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, portalKey: string) => {
    // Mocking an async backend authentication request
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (portalKey === 'DEMO_KEY' || portalKey === 'ADMIN_KEY') {
          const mockUser = { id: 'usr_' + Math.random().toString(36).substr(2, 9), email, name: email.split('@')[0] };
          setUser(mockUser);
          localStorage.setItem('nova_agentic_session', JSON.stringify(mockUser));
          resolve();
        } else {
          reject(new Error('Invalid Operator ID or Security Key.'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nova_agentic_session');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      logout,
      isLoading
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
