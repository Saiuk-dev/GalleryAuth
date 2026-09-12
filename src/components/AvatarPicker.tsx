import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '../theme';
import { Avatar } from './Avatar';
import { spacing, borderRadius } from '../theme/spacing';

interface AvatarPickerProps {
  selectedId?: string;
  onSelect: (id: string) => void;
}

const AVATAR_IDS = [
  'avatar-1', 'avatar-2', 'avatar-3', 'avatar-4',
  'avatar-5', 'avatar-6', 'avatar-7', 'avatar-8',
];

export const AvatarPicker: React.FC<AvatarPickerProps> = ({ selectedId, onSelect }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.grid}>
      {AVATAR_IDS.map((id) => {
        const isSelected = selectedId === id;
        return (
          <Pressable
            key={id}
            onPress={() => onSelect(id)}
            style={[
              styles.avatarContainer,
              {
                borderColor: isSelected ? colors.primary : 'transparent',
              }
            ]}
          >
            <Avatar avatarId={id} name="Avatar" size={60} />
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  avatarContainer: {
    width: '23%',
    aspectRatio: 1,
    marginBottom: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: borderRadius.full,
    padding: 2,
  },
});
