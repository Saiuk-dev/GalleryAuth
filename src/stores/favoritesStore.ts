import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FavoritesMap, GalleryImage } from '../types';

interface FavoritesState {
  favorites: FavoritesMap;
}

interface FavoritesActions {
  toggleFavorite: (image: GalleryImage) => void;
  isFavorite: (imageId: string) => boolean;
  removeFavorite: (imageId: string) => void;
  getFavoritesList: () => GalleryImage[];
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState & FavoritesActions>()(
  persist(
    (set, get) => ({
      favorites: {},
      toggleFavorite: (image: GalleryImage) =>
        set((state) => {
          const newFavorites = { ...state.favorites };
          if (newFavorites[image.id]) {
            delete newFavorites[image.id];
          } else {
            newFavorites[image.id] = image;
          }
          return { favorites: newFavorites };
        }),
      isFavorite: (imageId: string) => !!get().favorites[imageId],
      removeFavorite: (imageId: string) =>
        set((state) => {
          const newFavorites = { ...state.favorites };
          delete newFavorites[imageId];
          return { favorites: newFavorites };
        }),
      getFavoritesList: () => Object.values(get().favorites),
      clearFavorites: () => set({ favorites: {} }),
    }),
    {
      name: '@galleryauth/v1/favorites',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
