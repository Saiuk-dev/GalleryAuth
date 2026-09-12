import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { registrationSchema, RegistrationFormData } from '../../utils/validators';
import { Input, Button, RadioGroup, CityPicker } from '../../components';
import { useTheme } from '../../theme';
import { useAuth } from '../../hooks';
import { useToast } from '../../components/Toast';
import { AuthStackParamList } from '../../types';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

export const RegisterScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { register } = useAuth();
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: '',
      email: '',
      gender: 'male',
      mobileNumber: '',
      address: '',
      city: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: RegistrationFormData) => {
    setIsLoading(true);
    try {
      const result = await register(data);
      if (!result.success) {
        showToast(result.error || 'Registration failed', 'error');
      } else {
        showToast('Account created! Please log in.', 'success');
        navigation.navigate('Login');
      }
    } catch (error: any) {
      showToast(error.message || 'Registration failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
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
        render={({ field: { onChange, value } }) => (
          <Input
            label="Email"
            onChangeText={onChange}
            value={value}
            error={errors.email?.message}
            keyboardType="email-address"
            autoCapitalize="none"
          />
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
            label="Mobile Number (10 digits)"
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
          <Input label="Address" onChangeText={onChange} value={value} error={errors.address?.message} multiline />
        )}
      />

      <Controller
        control={control}
        name="city"
        render={({ field: { onChange, value } }) => (
          <CityPicker label="City" value={value} onChange={onChange} error={errors.city?.message} />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <Input label="Password" onChangeText={onChange} value={value} error={errors.password?.message} secureTextEntry />
        )}
      />

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, value } }) => (
          <Input label="Confirm Password" onChangeText={onChange} value={value} error={errors.confirmPassword?.message} secureTextEntry />
        )}
      />

      <Button title="Register" onPress={handleSubmit(onSubmit)} loading={isLoading} style={styles.button} />

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={[styles.link, { color: colors.text }]}>
          Already have an account? <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Login</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  button: { marginTop: 20 },
  link: { textAlign: 'center', marginTop: 20, fontSize: 14 },
});
