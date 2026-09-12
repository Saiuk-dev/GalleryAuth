import React from 'react';
import { View, Text, Modal, StyleSheet, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { spacing, borderRadius, fontSize, fontWeight } from '../theme/spacing';
import { Button } from './Button';

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  destructive?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  destructive = false,
}) => {
  const { colors } = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          <Text style={[styles.message, { color: colors.text + 'CC' }]}>{message}</Text>
          
          <View style={styles.actions}>
            <View style={styles.buttonWrapper}>
              <Button title={cancelLabel} onPress={onCancel} variant="outline" />
            </View>
            <View style={{ width: spacing.md }} />
            <View style={styles.buttonWrapper}>
              <Button 
                title={confirmLabel} 
                onPress={onConfirm} 
                variant="primary"
                style={destructive ? { backgroundColor: colors.error } : undefined}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  card: {
    width: '100%',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold as TextStyle['fontWeight'],
    marginBottom: spacing.sm,
  },
  message: {
    fontSize: fontSize.md,
    marginBottom: spacing.xl,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  buttonWrapper: {
    flex: 1,
  },
});
