import { useFavoritesStore } from '../src/stores/favoritesStore';
import { GalleryImage } from '../src/types';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
  clear: jest.fn(() => Promise.resolve()),
}));

describe('FavoritesStore', () => {
  beforeEach(() => {
    useFavoritesStore.getState().clearFavorites();
  });

  const mockImage: GalleryImage = {
    id: '10',
    author: 'Paul Jarvis',
    width: 2500,
    height: 1667,
    url: 'https://unsplash.com/photos/6J--NXulQCs',
    downloadUrl: 'https://picsum.photos/id/10/2500/1667',
  };

  it('should toggle favorite on and off', () => {
    expect(useFavoritesStore.getState().isFavorite('10')).toBe(false);

    // Add to favorites
    useFavoritesStore.getState().toggleFavorite(mockImage);
    expect(useFavoritesStore.getState().isFavorite('10')).toBe(true);
    expect(useFavoritesStore.getState().getFavoritesList()).toHaveLength(1);

    // Remove from favorites
    useFavoritesStore.getState().toggleFavorite(mockImage);
    expect(useFavoritesStore.getState().isFavorite('10')).toBe(false);
    expect(useFavoritesStore.getState().getFavoritesList()).toHaveLength(0);
  });

  it('should remove favorite directly by id', () => {
    useFavoritesStore.getState().toggleFavorite(mockImage);
    expect(useFavoritesStore.getState().isFavorite('10')).toBe(true);

    useFavoritesStore.getState().removeFavorite('10');
    expect(useFavoritesStore.getState().isFavorite('10')).toBe(false);
  });

  it('should clear all favorites', () => {
    const secondImage: GalleryImage = {
      ...mockImage,
      id: '20',
      author: 'Aleks Dorohovich',
    };

    useFavoritesStore.getState().toggleFavorite(mockImage);
    useFavoritesStore.getState().toggleFavorite(secondImage);
    expect(useFavoritesStore.getState().getFavoritesList()).toHaveLength(2);

    useFavoritesStore.getState().clearFavorites();
    expect(useFavoritesStore.getState().getFavoritesList()).toHaveLength(0);
  });
});
