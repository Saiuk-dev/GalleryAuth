import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTheme } from '../../theme';
import { useUserStore } from '../../stores';
import { profileEditSchema, ProfileEditFormData } from '../../utils/validators';
import { Input, Button, RadioGroup, CityPicker, AvatarPicker } from '../../components';
import { useToast } from '../../components/Toast';

export const EditProfileScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { showToast } = useToast();
  const { currentUser, updateProfile } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<ProfileEditFormData>({
    resolver: zodResolver(profileEditSchema),
    defaultValues: {
      fullName: currentUser?.fullName || '',
      email: currentUser?.email || '',
      gender: currentUser?.gender || 'male',
      mobileNumber: currentUser?.mobileNumber || '',
      address: currentUser?.address || '',
      city: currentUser?.city || '',
      avatarId: currentUser?.avatarId || 'avatar-1',
    },
  });

  const onSubmit = async (data: ProfileEditFormData) => {
    setIsLoading(true);
    try {
      if (currentUser?.id) {
        updateProfile(currentUser.id, data);
        showToast('Profile updated successfully', 'success');
        navigation.goBack();
      }
    } catch (error) {
      showToast('Failed to update profile', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Controller
        control={control}
        name="avatarId"
        render={({ field: { onChange, value } }) => (
          <AvatarPicker selectedId={value} onSelect={onChange} />
        )}
      />
      
      <Controller
        control={control}
        name="fullName"
        render={({ field: { onChange, value } }) => (
          <Input label="Full Name" onChangeText={onChange} value={value} error={errors.fullName?.message} />
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field: { value } }) => (
          <Input label="Email" value={value} editable={false} style={{ opacity: 0.7 }} />
        )}
      />

      <Controller
        control={control}
        name="gender"
        render={({ field: { onChange, value } }) => (
          <RadioGroup
            label="Gender"
            options={[
              { label: 'Male', value: 'male' },
              { label: 'Female', value: 'female' },
              { label: 'Other', value: 'other' },
            ]}
            value={value}
            onChange={onChange}
            error={errors.gender?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="mobileNumber"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Mobile Number"
            onChangeText={onChange}
            value={value}
            error={errors.mobileNumber?.message}
            keyboardType="phone-pad"
          />
        )}
      />

      <Controller
        control={control}
        name="address"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Address"
            onChangeText={onChange}
            value={value}
            error={errors.address?.message}
            multiline
          />
        )}
      />

      <Controller
        control={control}
        name="city"
        render={({ field: { onChange, value } }) => (
          <CityPicker
            label="City"
            value={value}
            onChange={onChange}
            error={errors.city?.message}
          />
        )}
      />

      <Button title="Save Changes" onPress={handleSubmit(onSubmit)} loading={isLoading} style={styles.button} />
    </ScrollView>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  button: { marginTop: 20 },
});
