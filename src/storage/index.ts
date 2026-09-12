import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIX = '@galleryauth/v1/';

export enum StorageKeys {
  USERS = 'USERS',
  SESSION = 'SESSION',
  FAVORITES = 'FAVORITES',
  SETTINGS = 'SETTINGS',
}

const getFullKey = (key: StorageKeys) => `${PREFIX}${key}`;

export const storageService = {
  async get<T>(key: StorageKeys): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(getFullKey(key));
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.error(`Error reading storage key ${key}:`, e);
      return null;
    }
  },

  async set<T>(key: StorageKeys, value: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(getFullKey(key), jsonValue);
    } catch (e) {
      console.error(`Error setting storage key ${key}:`, e);
    }
  },

  async remove(key: StorageKeys): Promise<void> {
    try {
      await AsyncStorage.removeItem(getFullKey(key));
    } catch (e) {
      console.error(`Error removing storage key ${key}:`, e);
    }
  },

  async clear(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const appKeys = keys.filter(k => k.startsWith(PREFIX));
      await AsyncStorage.multiRemove(appKeys);
    } catch (e) {
      console.error('Error clearing storage:', e);
    }
  }
};
