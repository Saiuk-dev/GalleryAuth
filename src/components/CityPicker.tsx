import React, { useState } from 'react';
import { View, Text, Modal, FlatList, Pressable, StyleSheet, SafeAreaView, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { spacing, borderRadius, fontSize, fontWeight } from '../theme/spacing';
import { SearchBar } from './SearchBar';
import { INDIAN_CITIES } from '../utils/cities';

interface CityPickerProps {
  label?: string;
  value: string;
  onSelect?: (city: string) => void;
  onChange?: (city: string) => void;
  error?: string;
}

export const CityPicker: React.FC<CityPickerProps> = ({ label = 'City', value, onSelect, onChange, error }) => {
  const { colors } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState('');

  const filteredCities = INDIAN_CITIES.filter(city => 
    city.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (city: string) => {
    if (onSelect) onSelect(city);
    if (onChange) onChange(city);
    setModalVisible(false);
    setSearch('');
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <Pressable
        style={[
          styles.picker,
          { 
            backgroundColor: colors.surface, 
            borderColor: error ? colors.error : colors.border 
          }
        ]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={{ color: value ? colors.text : colors.text + '80', fontSize: fontSize.md }}>
          {value || 'Select a city'}
        </Text>
      </Pressable>
      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}

      <Modal visible={modalVisible} animationType="slide">
        <SafeAreaView style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          <View style={styles.header}>
            <Pressable onPress={() => setModalVisible(false)} hitSlop={10}>
              <Text style={[styles.closeBtn, { color: colors.text }]}>✕</Text>
            </Pressable>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Select City</Text>
            <View style={{ width: 24 }} />
          </View>
          
          <View style={styles.searchContainer}>
            <SearchBar value={search} onChangeText={setSearch} placeholder="Search cities..." />
          </View>

          <FlatList
            data={filteredCities}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <Pressable
                style={[styles.cityItem, { borderBottomColor: colors.border }]}
                onPress={() => handleSelect(item)}
              >
                <Text style={{ color: colors.text, fontSize: fontSize.md }}>{item}</Text>
              </Pressable>
            )}
            ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: colors.border }} />}
          />
        </SafeAreaView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium as TextStyle['fontWeight'],
    marginBottom: spacing.xs,
  },
  picker: {
    borderWidth: 1,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 48,
    justifyContent: 'center',
  },
  error: {
    fontSize: fontSize.xs,
    marginTop: spacing.xs,
  },
  modalContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  closeBtn: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold as TextStyle['fontWeight'],
  },
  searchContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  cityItem: {
    padding: spacing.md,
  },
});
