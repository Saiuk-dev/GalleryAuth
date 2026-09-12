import { useGalleryStore } from '../src/stores/galleryStore';
import { GalleryImage } from '../src/types';

describe('GalleryStore', () => {
  beforeEach(() => {
    useGalleryStore.getState().reset();
  });

  const mockImages: GalleryImage[] = [
    { id: '1', author: 'Author One', width: 500, height: 400, url: 'https://example.com/1', downloadUrl: 'https://example.com/1.jpg' },
    { id: '2', author: 'Author Two', width: 600, height: 450, url: 'https://example.com/2', downloadUrl: 'https://example.com/2.jpg' },
  ];

  it('should set images correctly', () => {
    useGalleryStore.getState().setImages(mockImages);
    expect(useGalleryStore.getState().images).toEqual(mockImages);
  });

  it('should append images and deduplicate by id', () => {
    useGalleryStore.getState().setImages(mockImages);

    const newImages: GalleryImage[] = [
      { id: '2', author: 'Author Two Duplicate', width: 600, height: 450, url: 'https://example.com/2', downloadUrl: 'https://example.com/2.jpg' },
      { id: '3', author: 'Author Three', width: 700, height: 500, url: 'https://example.com/3', downloadUrl: 'https://example.com/3.jpg' },
    ];

    useGalleryStore.getState().appendImages(newImages);

    const currentImages = useGalleryStore.getState().images;
    expect(currentImages).toHaveLength(3);
    expect(currentImages.map(img => img.id)).toEqual(['1', '2', '3']);
  });

  it('should increment page number', () => {
    expect(useGalleryStore.getState().page).toBe(1);
    useGalleryStore.getState().incrementPage();
    expect(useGalleryStore.getState().page).toBe(2);
  });

  it('should reset store to initial state', () => {
    useGalleryStore.getState().setImages(mockImages);
    useGalleryStore.getState().setPage(5);
    useGalleryStore.getState().reset();

    expect(useGalleryStore.getState().images).toEqual([]);
    expect(useGalleryStore.getState().page).toBe(1);
  });
});
