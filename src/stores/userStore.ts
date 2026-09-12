import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

interface UserState {
  users: User[];
  currentUser: User | null;
}

interface UserActions {
  register: (user: User) => void;
  loadCurrentUser: (userId: string) => void;
  updateProfile: (userId: string, updates: Partial<User>) => void;
  findByEmail: (email: string) => User | undefined;
  clearCurrentUser: () => void;
}

export const useUserStore = create<UserState & UserActions>()(
  persist(
    (set, get) => ({
      users: [],
      currentUser: null,
      register: (user: User) => set((state) => ({ users: [...state.users, user] })),
      loadCurrentUser: (userId: string) => {
        const user = get().users.find((u) => u.id === userId);
        set({ currentUser: user || null });
      },
      updateProfile: (userId: string, updates: Partial<User>) =>
        set((state) => {
          const updatedUsers = state.users.map((u) => (u.id === userId ? { ...u, ...updates } : u));
          const isCurrent = state.currentUser?.id === userId;
          return {
            users: updatedUsers,
            currentUser: isCurrent ? { ...state.currentUser!, ...updates } : state.currentUser,
          };
        }),
      findByEmail: (email: string) => get().users.find((u) => u.email === email),
      clearCurrentUser: () => set({ currentUser: null }),
    }),
    {
      name: '@galleryauth/v1/users',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        users: state.users,
      }),
    }
  )
);
