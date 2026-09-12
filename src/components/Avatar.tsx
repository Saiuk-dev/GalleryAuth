import React from 'react';
import { View, Text, StyleSheet, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { fontWeight } from '../theme/spacing';

import { Image } from 'expo-image';

interface AvatarProps {
  avatarId?: string;
  name?: string;
  size?: number;
  source?: { uri?: string };
}

const AVATARS: Record<string, string> = {
  'avatar-1': '👤',
  'avatar-2': '🦊',
  'avatar-3': '🐱',
  'avatar-4': '🐶',
  'avatar-5': '🦁',
  'avatar-6': '🐼',
  'avatar-7': '🐨',
  'avatar-8': '🦉',
};

const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#82E0AA'];

const getInitials = (name?: string) => {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return '?';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const getColorForName = (name?: string) => {
  if (!name) return COLORS[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COLORS[Math.abs(hash) % COLORS.length];
};

export const Avatar: React.FC<AvatarProps> = ({ avatarId, name = '', size = 48, source }) => {
  const { colors } = useTheme();
  const radius = size / 2;

  if (source?.uri) {
    return (
      <Image
        source={{ uri: source.uri }}
        style={{ width: size, height: size, borderRadius: radius }}
        contentFit="cover"
      />
    );
  }

  if (avatarId && AVATARS[avatarId]) {
    return (
      <View
        style={[
          styles.container,
          {
            width: size,
            height: size,
            borderRadius: radius,
            backgroundColor: colors.surfaceVariant,
          },
        ]}
      >
        <Text style={{ fontSize: size * 0.5 }}>{AVATARS[avatarId]}</Text>
      </View>
    );
  }

  const bgColor = getColorForName(name);
  const initials = getInitials(name);

  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: radius, backgroundColor: bgColor }]}>
      <Text style={[styles.text, { fontSize: size * 0.4 }]}>{initials}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  text: {
    color: '#FFF',
    fontWeight: fontWeight.bold as TextStyle['fontWeight'],
  },
});
