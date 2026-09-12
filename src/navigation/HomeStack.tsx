import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../types';
import GalleryScreen from '../screens/gallery/GalleryScreen';
import ImageDetailsScreen from '../screens/gallery/ImageDetailsScreen';
import { useTheme } from '../theme';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator screenOptions={{ 
      headerStyle: { backgroundColor: colors.surface },
      headerTintColor: colors.text,
      headerShadowVisible: false,
      contentStyle: { backgroundColor: colors.background },
    }}>
      <Stack.Screen name="Gallery" component={GalleryScreen} options={{ title: 'Gallery' }} />
      <Stack.Screen name="ImageDetails" component={ImageDetailsScreen} options={{ title: 'Image Details' }} />
    </Stack.Navigator>
  );
}
