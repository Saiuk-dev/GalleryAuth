import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { spacing, borderRadius, fontSize, fontWeight } from '../theme/spacing';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
}) => {
  const { colors } = useTheme();

  const getBackgroundColor = (pressed: boolean) => {
    if (disabled) return colors.surfaceVariant;
    if (variant === 'primary') return pressed ? colors.primary + 'CC' : colors.primary;
    if (variant === 'secondary') return pressed ? colors.secondary + 'CC' : colors.secondary;
    return 'transparent';
  };

  const getTextColor = () => {
    if (disabled) return colors.text + '80';
    if (variant === 'outline') return colors.primary;
    return colors.background;
  };

  const getBorderColor = () => {
    if (variant === 'outline') return disabled ? colors.border : colors.primary;
    return 'transparent';
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: getBackgroundColor(pressed),
          borderColor: getBorderColor(),
          borderWidth: variant === 'outline' ? 1 : 0,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  text: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold as TextStyle['fontWeight'],
  },
});
