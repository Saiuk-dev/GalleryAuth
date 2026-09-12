import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
  themeMode: 'light' | 'dark' | 'system';
}

interface SettingsActions {
  setThemeMode: (mode: 'light' | 'dark' | 'system') => void;
}

export const useSettingsStore = create<SettingsState & SettingsActions>()(
  persist(
    (set) => ({
      themeMode: 'system',
      setThemeMode: (mode: 'light' | 'dark' | 'system') => set({ themeMode: mode }),
    }),
    {
      name: '@galleryauth/v1/settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
