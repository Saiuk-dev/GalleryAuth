import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppTabsParamList } from '../types';
import { useTheme } from '../theme';
import HomeStack from './HomeStack';
import FavoritesStack from './FavoritesStack';
import ProfileStack from './ProfileStack';

const Tab = createBottomTabNavigator<AppTabsParamList>();

export default function AppTabs() {
  const { colors } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.tabBarBorder,
        },
        tabBarIcon: ({ color, size }) => {
          let icon = '';
          if (route.name === 'HomeStack') icon = '🏠';
          else if (route.name === 'FavoritesStack') icon = '❤️';
          else if (route.name === 'ProfileStack') icon = '👤';
          return <Text style={{ fontSize: size, color }}>{icon}</Text>;
        },
      })}
    >
      <Tab.Screen 
        name="HomeStack" 
        component={HomeStack} 
        options={{ title: 'Home' }} 
      />
      <Tab.Screen 
        name="FavoritesStack" 
        component={FavoritesStack} 
        options={{ title: 'Favorites' }} 
      />
      <Tab.Screen 
        name="ProfileStack" 
        component={ProfileStack} 
        options={{ title: 'Profile' }} 
      />
    </Tab.Navigator>
  );
}
