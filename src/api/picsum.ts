import { apiClient } from './client';
import { GalleryImage } from '../types';

interface PicsumImage {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export async function fetchImages(page: number, limit: number = 20): Promise<GalleryImage[]> {
  const data = await apiClient.get<PicsumImage[]>('/v2/list', {
    page: page.toString(),
    limit: limit.toString(),
  });

  return data.map((img) => ({
    id: img.id,
    author: img.author,
    width: img.width,
    height: img.height,
    url: img.url,
    downloadUrl: img.download_url,
  }));
}
