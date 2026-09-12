import React, { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { SearchBar, FilterChips, ImageCard, LoadingSpinner, EmptyState } from '../../components';
import { usePaginatedFetch, useDebouncedValue } from '../../hooks';
import { useFavoritesStore } from '../../stores';
import { HomeStackParamList, GalleryImage } from '../../types';

export const GalleryScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const { images, isLoading, isRefreshing, hasMore, loadMore, refresh, error } = usePaginatedFetch();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebouncedValue(searchQuery, 300);
  const [activeFilter, setActiveFilter] = useState<'All' | 'A-M' | 'N-Z'>('All');
  const isFavorite = useFavoritesStore((state) => state.isFavorite);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const filteredData = useMemo(() => {
    return images.filter((item: GalleryImage) => {
      const name = item.author.toLowerCase();
      if (debouncedSearch && !name.includes(debouncedSearch.toLowerCase())) {
        return false;
      }
      if (activeFilter === 'A-M') {
        if (!/^[a-m]/i.test(name)) return false;
      } else if (activeFilter === 'N-Z') {
        if (!/^[n-z]/i.test(name)) return false;
      }
      return true;
    });
  }, [images, debouncedSearch, activeFilter]);

  if (error && !images.length) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <EmptyState
          title="Error loading gallery"
          message={error}
          actionLabel="Retry"
          onAction={refresh}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerControls}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search authors..." />
        <FilterChips
          options={['All', 'A-M', 'N-Z']}
          selected={activeFilter}
          onSelect={(val) => setActiveFilter(val as 'All' | 'A-M' | 'N-Z')}
        />
      </View>
      <FlatList
        data={filteredData}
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
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshing={isRefreshing}
        onRefresh={refresh}
        ListFooterComponent={isLoading && hasMore ? <LoadingSpinner size="small" /> : null}
        ListEmptyComponent={
          !isLoading ? (
            <EmptyState
              title="No images found"
              message="Try adjusting your search query or filter"
            />
          ) : null
        }
        contentContainerStyle={[
          styles.list,
          filteredData.length === 0 && !isLoading && { flex: 1, justifyContent: 'center' },
        ]}
      />
    </View>
  );
};

export default GalleryScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerControls: { paddingHorizontal: 12, paddingTop: 12 },
  list: { padding: 8, paddingBottom: 24 },
});
