import { NavigatorScreenParams } from '@react-navigation/native';

// User (registered + logged-in identity)
export interface User {
  id: string;              // uuid, generated at registration
  fullName: string;
  email: string;           // unique key for login lookup
  gender: 'male' | 'female' | 'other';
  mobileNumber: string;    // 10 digits
  address: string;
  city: string;
  passwordHash: string;    // never store plaintext
  avatarId?: string;       // predefined avatar selection
}

// Image (normalized from Picsum API)
export interface GalleryImage {
  id: string;
  author: string;
  url: string;
  downloadUrl: string;
  width: number;
  height: number;
}

// Favorite (persisted subset, keyed by id for O(1) lookup)
export type FavoritesMap = Record<string /* imageId */, GalleryImage>;

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  Gallery: undefined;
  ImageDetails: { imageId: string };
};

export type FavoritesStackParamList = {
  Favorites: undefined;
  ImageDetails: { imageId: string };
};

export type ProfileStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
};

export type AppTabsParamList = {
  HomeStack: NavigatorScreenParams<HomeStackParamList>;
  FavoritesStack: NavigatorScreenParams<FavoritesStackParamList>;
  ProfileStack: NavigatorScreenParams<ProfileStackParamList>;
};

export type RootStackParamList = {
  AuthStack: NavigatorScreenParams<AuthStackParamList>;
  AppTabs: NavigatorScreenParams<AppTabsParamList>;
};
