import React from 'react';
import { View, Text, Pressable, StyleSheet, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { spacing, fontSize, borderRadius } from '../theme/spacing';

interface Option {
  label: string;
  value: string;
}

interface RadioGroupProps {
  label?: string;
  options: Option[];
  selectedValue?: string;
  value?: string;
  onSelect?: (value: string) => void;
  onChange?: (value: string) => void;
  error?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  options,
  selectedValue,
  value,
  onSelect,
  onChange,
  error,
}) => {
  const { colors } = useTheme();
  const activeValue = selectedValue !== undefined ? selectedValue : value;

  const handleSelect = (val: string) => {
    if (onSelect) onSelect(val);
    if (onChange) onChange(val);
  };

  return (
    <View style={styles.container}>
      {label && <Text style={[styles.label, { color: colors.text }]}>{label}</Text>}
      <View style={styles.group}>
        {options.map((option) => {
          const isSelected = activeValue === option.value;
          return (
            <Pressable
              key={option.value}
              style={styles.option}
              onPress={() => handleSelect(option.value)}
            >
              <View
                style={[
                  styles.outerCircle,
                  { borderColor: isSelected ? colors.primary : colors.border },
                ]}
              >
                {isSelected && (
                  <View style={[styles.innerCircle, { backgroundColor: colors.primary }]} />
                )}
              </View>
              <Text style={[styles.label, { color: colors.text }]}>{option.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  group: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.lg,
    marginBottom: spacing.sm,
  },
  outerCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  innerCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  label: {
    fontSize: fontSize.md,
  },
  error: {
    fontSize: fontSize.xs,
    marginTop: spacing.xs,
  },
});
