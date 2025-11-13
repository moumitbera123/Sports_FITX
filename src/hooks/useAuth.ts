import { useAuthStore as useRawAuthStore } from '../store';

/**
 * Hook to access auth state and methods
 * Usage: const { user, isLoading, signupWithPhone, verifyOTP, logout } = useAuth();
 */
export const useAuth = () => {
  const {
    user,
    isLoading,
    signupWithPhone,
    verifyOTP,
    logout,
    setUser,
    setIsLoading,
  } = useRawAuthStore();

  const isSignedIn = user !== null;

  return {
    user,
    isLoading,
    isSignedIn,
    signupWithPhone,
    verifyOTP,
    logout,
    setUser,
    setIsLoading,
  };
};
