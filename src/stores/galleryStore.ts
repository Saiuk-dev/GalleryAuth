import { create } from 'zustand';
import { GalleryImage } from '../types';

interface GalleryState {
  images: GalleryImage[];
  page: number;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  hasMore: boolean;
}

interface GalleryActions {
  setImages: (images: GalleryImage[]) => void;
  appendImages: (images: GalleryImage[]) => void;
  setPage: (page: number) => void;
  incrementPage: () => void;
  setLoading: (loading: boolean) => void;
  setRefreshing: (refreshing: boolean) => void;
  setError: (error: string | null) => void;
  setHasMore: (hasMore: boolean) => void;
  reset: () => void;
}

const initialState: GalleryState = {
  images: [],
  page: 1,
  isLoading: false,
  isRefreshing: false,
  error: null,
  hasMore: true,
};

export const useGalleryStore = create<GalleryState & GalleryActions>((set) => ({
  ...initialState,
  setImages: (images: GalleryImage[]) => set({ images }),
  appendImages: (images: GalleryImage[]) =>
    set((state) => {
      const existingIds = new Set(state.images.map((img) => img.id));
      const newImages = images.filter((img) => !existingIds.has(img.id));
      return { images: [...state.images, ...newImages] };
    }),
  setPage: (page: number) => set({ page }),
  incrementPage: () => set((state) => ({ page: state.page + 1 })),
  setLoading: (loading: boolean) => set({ isLoading: loading }),
  setRefreshing: (refreshing: boolean) => set({ isRefreshing: refreshing }),
  setError: (error: string | null) => set({ error }),
  setHasMore: (hasMore: boolean) => set({ hasMore }),
  reset: () => set(initialState),
}));
