import React from 'react';
import { View, ScrollView, Text, StyleSheet, Dimensions } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { Image } from 'expo-image';
import { useTheme } from '../../theme';
import { useGalleryStore, useFavoritesStore } from '../../stores';
import { useImageActions } from '../../hooks';
import { IconButton } from '../../components';
import { useToast } from '../../components/Toast';
import { HomeStackParamList, GalleryImage } from '../../types';

export const ImageDetailsScreen = () => {
  const route = useRoute<RouteProp<HomeStackParamList, 'ImageDetails'>>();
  const { imageId } = route.params;
  const { colors } = useTheme();
  const { showToast } = useToast();
  
  const galleryImage = useGalleryStore((state) => state.images.find((img: GalleryImage) => img.id === imageId));
  const favoriteImage = useFavoritesStore((state) => state.favorites[imageId]);
  const image = galleryImage || favoriteImage;
  
  const isFavorite = useFavoritesStore((state) => state.isFavorite(imageId));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const { downloadImage, shareImage, isDownloading } = useImageActions();

  if (!image) {
    return (
      <View style={[styles.container, styles.centered, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.textSecondary }}>Image not found</Text>
      </View>
    );
  }

  const imageUrl = image.downloadUrl || image.url;

  const handleDownload = async () => {
    const result = await downloadImage(imageUrl, image.id);
    if (result.success) {
      showToast('Image saved to gallery!', 'success');
    } else {
      showToast(result.error || 'Failed to download image', 'error');
    }
  };

  const handleShare = async () => {
    await shareImage(imageUrl);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Image
        source={{ uri: imageUrl }}
        style={[styles.image, { height: Dimensions.get('window').height * 0.55 }]}
        contentFit="contain"
      />
      
      <View style={styles.content}>
        <Text style={[styles.author, { color: colors.text }]}>{image.author}</Text>
        <Text style={[styles.info, { color: colors.textSecondary }]}>Image ID: {image.id}</Text>
        <Text style={[styles.info, { color: colors.textSecondary }]}>Original Dimensions: {image.width} × {image.height}</Text>
        
        <View style={styles.actions}>
          <IconButton
            icon={isFavorite ? "heart" : "heart-outline"}
            color={isFavorite ? colors.heart || '#E74C3C' : colors.text}
            size={28}
            onPress={() => toggleFavorite(image)}
          />
          <IconButton
            icon="download-outline"
            color={colors.primary}
            size={28}
            onPress={handleDownload}
            loading={isDownloading}
          />
          <IconButton
            icon="share-social-outline"
            color={colors.primary}
            size={28}
            onPress={handleShare}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default ImageDetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', backgroundColor: '#000' },
  content: { padding: 20 },
  author: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  info: { fontSize: 16, marginBottom: 4 },
  actions: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    marginTop: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
});
