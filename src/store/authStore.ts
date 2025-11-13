import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  phoneNumber: string;
  userId?: string;
  name?: string;
  authToken?: string;
}

export interface AuthStore {
  // State
  user: User | null;
  isLoading: boolean;
  isHydrated: boolean;
  
  // Auth Methods
  signupWithPhone: (phoneNumber: string) => Promise<{ sessionId: string }>;
  verifyOTP: (sessionId: string, otp: string) => Promise<void>;
  logout: () => Promise<void>;
  
  // State Management
  setUser: (user: User | null) => void;
  setIsLoading: (loading: boolean) => void;
  setIsHydrated: (hydrated: boolean) => void;
  
  // Computed
  isSignedIn: () => boolean;
}

const useAuthStore = create<AuthStore>()(
  persist(
    (set, get): AuthStore => ({
      // Initial State
      user: null,
      isLoading: false,
      isHydrated: false,

      // Computed
      isSignedIn: () => (get() as any).user !== null,

      // State Setters
      setUser: (user: User | null) => {
        set({ user });
      },

      setIsLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setIsHydrated: (hydrated: boolean) => {
        set({ isHydrated: hydrated });
      },

      // Auth Methods
      signupWithPhone: async (phoneNumber: string) => {
        try {
          set({ isLoading: true });

          // Mock API call - Replace with your actual API
          await new Promise(resolve => setTimeout(resolve, 1500));

          // Generate mock session ID
          const sessionId = 'session_' + Date.now();

          return { sessionId };
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      verifyOTP: async (sessionId: string, otp: string) => {
        try {
          set({ isLoading: true });

          // Mock API call - Replace with your actual API
          await new Promise(resolve => setTimeout(resolve, 1500));

          // Mock user creation with auth token
          const newUser: User = {
            phoneNumber: '+1234567890', // This should come from previous signup
            userId: 'user_' + Date.now(),
            name: 'Sports User',
            authToken: 'token_' + Date.now(),
          };

          set({ user: newUser });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        try {
          set({ isLoading: true });

          // Mock API call
          await new Promise(resolve => setTimeout(resolve, 500));

          set({ user: null });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: 'auth-storage', // Name of the storage
      storage: createJSONStorage(() => AsyncStorage), // Use AsyncStorage
      partialize: (state: AuthStore) => ({
        user: state.user, // Only persist user data
      }),
    }
  )
);

export default useAuthStore;
