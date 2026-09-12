import React, { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { SearchBar, ImageCard, EmptyState } from '../../components';
import { useFavoritesStore } from '../../stores';
import { useDebouncedValue } from '../../hooks';
import { FavoritesStackParamList, GalleryImage } from '../../types';

export const FavoritesScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<FavoritesStackParamList>>();
  const favoritesMap = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isFavorite = useFavoritesStore((state) => state.isFavorite);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebouncedValue(searchQuery, 300);

  const favorites = useMemo(() => Object.values(favoritesMap), [favoritesMap]);

  const filteredFavorites = useMemo(() => {
    if (!debouncedSearch) return favorites;
    return favorites.filter((item: GalleryImage) => 
      item.author.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [favorites, debouncedSearch]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.searchContainer}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search favorites..." />
      </View>
      <FlatList
        data={filteredFavorites}
        keyExtractor={(item: GalleryImage) => item.id}
        numColumns={2}
        renderItem={({ item }: { item: GalleryImage }) => (
          <ImageCard
            image={item}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(item)}
            onPress={() => navigation.navigate('ImageDetails', { imageId: item.id })}
          />
        )}
        ListEmptyComponent={
          favorites.length === 0 ? (
            <EmptyState 
              title="No favorites yet" 
              message="Browse the gallery and tap the heart icon to add favorites" 
            />
          ) : (
            <EmptyState title="No matching favorites" message="Try searching for a different author" />
          )
        }
        contentContainerStyle={[styles.list, filteredFavorites.length === 0 && { flex: 1, justifyContent: 'center' }]}
      />
    </View>
  );
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchContainer: { paddingHorizontal: 12, paddingTop: 12 },
  list: { padding: 8, paddingBottom: 24 },
});
