import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
  isAuthenticated: boolean;
  sessionUserId: string | null;
  isHydrated: boolean;
}

interface AuthActions {
  login: (userId: string) => void;
  logout: () => void;
  setHydrated: (value: boolean) => void;
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      sessionUserId: null,
      isHydrated: false,
      login: (userId: string) => set({ isAuthenticated: true, sessionUserId: userId }),
      logout: () => set({ isAuthenticated: false, sessionUserId: null }),
      setHydrated: (value: boolean) => set({ isHydrated: value }),
    }),
    {
      name: '@galleryauth/v1/session',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        sessionUserId: state.sessionUserId,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.setHydrated(true);
        }
      },
    }
  )
);
