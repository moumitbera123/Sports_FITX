import React, { createContext, useContext, useState, useCallback } from 'react';

export interface User {
  phoneNumber: string;
  userId?: string;
  name?: string;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isSignedIn: boolean;
  
  // Auth methods
  signupWithPhone: (phoneNumber: string) => Promise<{ sessionId: string }>;
  verifyOTP: (sessionId: string, otp: string) => Promise<void>;
  logout: () => Promise<void>;
  
  // State management
  setUser: (user: User | null) => void;
  setIsLoading: (loading: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const signupWithPhone = useCallback(async (phoneNumber: string) => {
    try {
      setIsLoading(true);
      // Mock API call - Replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate mock session ID
      const sessionId = 'session_' + Date.now();
      return { sessionId };
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyOTP = useCallback(async (sessionId: string, otp: string) => {
    try {
      setIsLoading(true);
      // Mock API call - Replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock user creation
      const newUser: User = {
        phoneNumber: '+1234567890', // This should come from previous signup
        userId: 'user_' + Date.now(),
        name: 'User',
      };
      
      setUser(newUser);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      setIsLoading(true);
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setUser(null);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value: AuthContextType = {
    user,
    isLoading,
    isSignedIn: user !== null,
    signupWithPhone,
    verifyOTP,
    logout,
    setUser,
    setIsLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
