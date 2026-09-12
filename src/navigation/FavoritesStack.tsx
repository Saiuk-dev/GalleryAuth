import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FavoritesStackParamList } from '../types';
import FavoritesScreen from '../screens/favorites/FavoritesScreen';
import ImageDetailsScreen from '../screens/gallery/ImageDetailsScreen';
import { useTheme } from '../theme';

const Stack = createNativeStackNavigator<FavoritesStackParamList>();

export default function FavoritesStack() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator screenOptions={{ 
      headerStyle: { backgroundColor: colors.surface },
      headerTintColor: colors.text,
      headerShadowVisible: false,
      contentStyle: { backgroundColor: colors.background },
    }}>
      <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Favorites' }} />
      <Stack.Screen name="ImageDetails" component={ImageDetailsScreen} options={{ title: 'Image Details' }} />
    </Stack.Navigator>
  );
}
