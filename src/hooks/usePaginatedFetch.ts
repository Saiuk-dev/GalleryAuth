import { useEffect, useRef, useCallback } from 'react';
import { useGalleryStore } from '../stores/galleryStore';
import { fetchImages } from '../api/picsum';

export function usePaginatedFetch() {
  const {
    images,
    isLoading,
    isRefreshing,
    error,
    page,
    hasMore,
    setImages,
    appendImages,
    setLoading,
    setRefreshing,
    setError,
    setPage,
    setHasMore,
  } = useGalleryStore();

  const isFetchingRef = useRef<boolean>(false);
  const limit = 20;

  const loadPage = useCallback(async (pageToLoad: number, isRefresh: boolean = false) => {
    if (isFetchingRef.current) return;
    if (!hasMore && !isRefresh) return;
    
    isFetchingRef.current = true;
    
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const newImages = await fetchImages(pageToLoad, limit);
      
      if (newImages.length < limit) {
        setHasMore(false);
      }

      if (isRefresh) {
        setImages(newImages);
      } else {
        appendImages(newImages);
      }
      
      setPage(pageToLoad);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
      isFetchingRef.current = false;
    }
  }, [hasMore, appendImages, setImages, setLoading, setRefreshing, setError, setPage, setHasMore]);

  const loadMore = useCallback(() => {
    if (!isLoading && !isRefreshing && hasMore) {
      loadPage(page + 1, false);
    }
  }, [isLoading, isRefreshing, hasMore, page, loadPage]);

  const refresh = useCallback(() => {
    setHasMore(true);
    loadPage(1, true);
  }, [loadPage, setHasMore]);

  useEffect(() => {
    if (images.length === 0 && !isLoading && !error) {
      loadPage(1, false);
    }
  }, []);

  return { images, isLoading, isRefreshing, error, hasMore, loadMore, refresh };
}
