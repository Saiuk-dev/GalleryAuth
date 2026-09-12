import { useCallback } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useUserStore } from '../stores/userStore';
import { hashPassword, verifyPassword } from '../utils/hash';
import { generateId } from '../utils/formatters';
import { RegistrationFormData } from '../utils/validators';
import { User } from '../types';

export function useAuth() {
  const { isAuthenticated, sessionUserId, login: authLogin, logout: authLogout } = useAuthStore();
  const { users, currentUser, register: storeRegister, loadCurrentUser, clearCurrentUser, findByEmail } = useUserStore();

  const login = useCallback(async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    const user = findByEmail(email);
    if (!user) {
      return { success: false, error: 'Invalid email or password' };
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return { success: false, error: 'Invalid email or password' };
    }

    authLogin(user.id);
    loadCurrentUser(user.id);
    return { success: true };
  }, [findByEmail, authLogin, loadCurrentUser]);

  const register = useCallback(async (
    data: RegistrationFormData
  ): Promise<{ success: boolean; error?: string }> => {
    const existingUser = findByEmail(data.email);
    if (existingUser) {
      return { success: false, error: 'An account with this email already exists' };
    }

    const passwordHash = await hashPassword(data.password);
    const newUser: User = {
      id: generateId(),
      fullName: data.fullName,
      email: data.email,
      gender: data.gender,
      mobileNumber: data.mobileNumber,
      address: data.address,
      city: data.city,
      passwordHash,
    };

    storeRegister(newUser);
    return { success: true };
  }, [findByEmail, storeRegister]);

  const logout = useCallback(() => {
    authLogout();
    clearCurrentUser();
  }, [authLogout, clearCurrentUser]);

  return { login, register, logout, currentUser, isAuthenticated, sessionUserId, loadCurrentUser };
}
