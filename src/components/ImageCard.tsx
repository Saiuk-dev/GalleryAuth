import React from 'react';
import { View, Text, StyleSheet, Pressable, useWindowDimensions, TextStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '../theme';
import { spacing, borderRadius, fontSize, fontWeight } from '../theme/spacing';
import { GalleryImage } from '../types';

interface ImageCardProps {
  image: GalleryImage;
  onPress: () => void;
  isFavorite: boolean;
  onToggleFavorite?: () => void;
  onFavoriteToggle?: () => void;
  width?: number;
}

const BLURHASH = 'L6PZfSi_.AyE_3t7t7R**0o#DgR4';

export const ImageCard: React.FC<ImageCardProps> = ({
  image,
  onPress,
  isFavorite,
  onToggleFavorite,
  onFavoriteToggle,
  width: propWidth,
}) => {
  const { colors } = useTheme();
  const { width: windowWidth } = useWindowDimensions();
  
  // Calculate width for 2 columns with padding or use propWidth
  const cardWidth = propWidth || (windowWidth - spacing.md * 3) / 2;
  const cardHeight = cardWidth * (3 / 4); // 4:3 aspect ratio

  const handleToggleFavorite = () => {
    if (onToggleFavorite) onToggleFavorite();
    if (onFavoriteToggle) onFavoriteToggle();
  };

  const imageSource = image.downloadUrl || image.url;

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        { backgroundColor: colors.surface, width: cardWidth }
      ]}
    >
      <View>
        <Image
          source={imageSource}
          placeholder={BLURHASH}
          contentFit="cover"
          style={{ width: cardWidth, height: cardHeight, borderTopLeftRadius: borderRadius.md, borderTopRightRadius: borderRadius.md }}
        />
        <Pressable
          onPress={handleToggleFavorite}
          style={styles.favoriteButton}
          hitSlop={10}
        >
          <Text style={styles.favoriteIcon}>{isFavorite ? '♥' : '♡'}</Text>
        </Pressable>
      </View>
      <View style={styles.info}>
        <Text style={[styles.author, { color: colors.text }]} numberOfLines={1}>
          {image.author}
        </Text>
        <Text style={[styles.id, { color: colors.text + '90' }]}>#{image.id}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteIcon: {
    fontSize: 18,
    color: '#FF4B4B',
  },
  info: {
    padding: spacing.sm,
  },
  author: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold as TextStyle['fontWeight'],
  },
  id: {
    fontSize: fontSize.xs,
    marginTop: 2,
  },
});
