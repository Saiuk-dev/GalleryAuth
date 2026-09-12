import { useState } from 'react';
import { File, Paths } from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';

export function useImageActions() {
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadImage = async (imageUrl: string, imageId: string): Promise<{ success: boolean; error?: string }> => {
    setIsDownloading(true);
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        return { success: false, error: 'Permission to access media library is required' };
      }

      const destination = new File(Paths.cache, `${imageId}.jpg`);
      const downloadedFile = await File.downloadFileAsync(imageUrl, destination, { idempotent: true });

      await MediaLibrary.saveToLibraryAsync(downloadedFile.uri);
      return { success: true };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    } finally {
      setIsDownloading(false);
    }
  };

  const shareImage = async (imageUrl: string): Promise<void> => {
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        throw new Error('Sharing is not available on this platform');
      }

      const destination = new File(Paths.cache, `temp_share_${Date.now()}.jpg`);
      const downloadedFile = await File.downloadFileAsync(imageUrl, destination, { idempotent: true });
      await Sharing.shareAsync(downloadedFile.uri);
    } catch (error) {
      console.error('Error sharing image:', error);
    }
  };

  return { downloadImage, shareImage, isDownloading };
}
