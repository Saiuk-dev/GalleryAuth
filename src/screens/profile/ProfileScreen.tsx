import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { useAuth } from '../../hooks';
import { Button, Avatar, ConfirmDialog } from '../../components';
import { ProfileStackParamList } from '../../types';

export const ProfileScreen = () => {
  const { colors, isDark, toggleTheme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { currentUser, logout } = useAuth();
  const [logoutVisible, setLogoutVisible] = useState(false);

  if (!currentUser) return null;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Avatar avatarId={currentUser.avatarId} name={currentUser.fullName} size={100} />
        <Text style={[styles.name, { color: colors.text }]}>{currentUser.fullName}</Text>
      </View>

      <View style={styles.infoSection}>
        <InfoRow label="Email" value={currentUser.email} colors={colors} />
        <InfoRow label="Gender" value={currentUser.gender.toUpperCase()} colors={colors} />
        <InfoRow label="Mobile" value={currentUser.mobileNumber} colors={colors} />
        <InfoRow label="Address" value={currentUser.address} colors={colors} />
        <InfoRow label="City" value={currentUser.city} colors={colors} />
      </View>

      <Button title="Edit Profile" onPress={() => navigation.navigate('EditProfile')} style={styles.button} />
      <Button title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"} onPress={toggleTheme} variant="secondary" style={styles.button} />
      <Button 
        title="Logout" 
        onPress={() => setLogoutVisible(true)} 
        style={styles.button}
        variant="outline"
      />

      <ConfirmDialog
        visible={logoutVisible}
        title="Logout"
        message="Are you sure you want to logout?"
        onConfirm={() => {
          setLogoutVisible(false);
          logout();
        }}
        onCancel={() => setLogoutVisible(false)}
        destructive
      />
    </ScrollView>
  );
};

export default ProfileScreen;

const InfoRow = ({ label, value, colors }: { label: string; value?: string; colors: any }) => (
  <View style={[styles.row, { borderBottomColor: colors.border }]}>
    <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
    <Text style={[styles.value, { color: colors.text }]}>{value || '-'}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  header: { alignItems: 'center', marginBottom: 24 },
  name: { fontSize: 24, fontWeight: 'bold', marginTop: 16 },
  infoSection: { marginBottom: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 1 },
  label: { fontSize: 16 },
  value: { fontSize: 16, fontWeight: '500' },
  button: { marginBottom: 14 },
});
