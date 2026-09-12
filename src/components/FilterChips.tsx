import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { spacing, borderRadius, fontSize, fontWeight } from '../theme/spacing';

interface FilterChipsProps {
  options?: string[];
  selectedFilter?: string;
  selected?: string;
  onSelectFilter?: (filter: string) => void;
  onSelect?: (filter: string) => void;
}

const DEFAULT_FILTERS = ['All', 'A–M', 'N–Z'];

export const FilterChips: React.FC<FilterChipsProps> = ({
  options = DEFAULT_FILTERS,
  selectedFilter,
  selected,
  onSelectFilter,
  onSelect,
}) => {
  const { colors } = useTheme();
  const activeFilter = selectedFilter !== undefined ? selectedFilter : selected;

  const handleSelect = (filter: string) => {
    if (onSelectFilter) onSelectFilter(filter);
    if (onSelect) onSelect(filter);
  };

  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {options.map((filter) => {
        const isSelected = activeFilter === filter;
        return (
          <Pressable
            key={filter}
            onPress={() => handleSelect(filter)}
            style={[
              styles.chip,
              {
                backgroundColor: isSelected ? colors.primary : colors.surfaceVariant,
                borderColor: isSelected ? colors.primary : colors.border,
              }
            ]}
          >
            <Text
              style={[
                styles.text,
                { color: isSelected ? colors.background : colors.text },
              ]}
            >
              {filter}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
    flexDirection: 'row',
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    marginRight: spacing.sm,
  },
  text: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium as TextStyle['fontWeight'],
  },
});
