import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { Animated, Text, StyleSheet, View, SafeAreaView, TextStyle } from 'react-native';
import { spacing, borderRadius, fontSize, fontWeight } from '../theme/spacing';

type ToastType = 'success' | 'error' | 'info';

interface ToastOptions {
  message: string;
  type?: ToastType;
}

interface ToastContextData {
  showToast: (messageOrOptions: string | ToastOptions, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextData | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toastConfig, setToastConfig] = useState<{ message: string; type: ToastType } | null>(null);
  const slideAnim = useRef(new Animated.Value(-100)).current;

  const showToast = useCallback((messageOrOptions: string | ToastOptions, type: ToastType = 'info') => {
    if (typeof messageOrOptions === 'object') {
      setToastConfig({ message: messageOrOptions.message, type: messageOrOptions.type || 'info' });
    } else {
      setToastConfig({ message: messageOrOptions, type });
    }
  }, []);

  useEffect(() => {
    if (toastConfig) {
      Animated.sequence([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(3000),
        Animated.timing(slideAnim, {
          toValue: -100,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setToastConfig(null);
      });
    }
  }, [toastConfig, slideAnim]);

  const getBackgroundColor = (type: ToastType) => {
    switch (type) {
      case 'success': return '#4CAF50';
      case 'error': return '#F44336';
      case 'info': return '#2196F3';
      default: return '#333333';
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toastConfig && (
        <SafeAreaView style={styles.container} pointerEvents="none">
          <Animated.View
            style={[
              styles.toast,
              {
                backgroundColor: getBackgroundColor(toastConfig.type),
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.text}>{toastConfig.message}</Text>
          </Animated.View>
        </SafeAreaView>
      )}
    </ToastContext.Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    elevation: 9999,
    alignItems: 'center',
  },
  toast: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    marginTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 4,
    maxWidth: '90%',
  },
  text: {
    color: '#FFF',
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium as TextStyle['fontWeight'],
  },
});
