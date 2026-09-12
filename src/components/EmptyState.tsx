import React from 'react';
import { View, Text, StyleSheet, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { spacing, fontSize, fontWeight } from '../theme/spacing';
import { Button } from './Button';

interface EmptyStateProps {
  title?: string;
  message?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  message,
  description,
  actionLabel,
  onAction,
}) => {
  const { colors } = useTheme();
  const displayTitle = title || message || 'No items';
  const displayMessage = title ? (message || description) : description;

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📷</Text>
      <Text style={[styles.title, { color: colors.text }]}>{displayTitle}</Text>
      {displayMessage && (
        <Text style={[styles.message, { color: colors.text + '90' }]}>{displayMessage}</Text>
      )}
      {actionLabel && onAction && (
        <Button title={actionLabel} onPress={onAction} style={styles.button} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  icon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold as TextStyle['fontWeight'],
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  message: {
    fontSize: fontSize.md,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  button: {
    minWidth: 150,
  },
});
