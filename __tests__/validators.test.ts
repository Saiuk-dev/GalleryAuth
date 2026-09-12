import { loginSchema, profileEditSchema, registrationSchema } from '../src/utils/validators';

describe('Validators', () => {
  describe('loginSchema', () => {
    it('should validate correct login credentials', () => {
      const result = loginSchema.safeParse({
        email: 'user@example.com',
        password: 'password123',
      });
      expect(result.success).toBe(true);
    });

    it('should reject invalid email format', () => {
      const result = loginSchema.safeParse({
        email: 'not-an-email',
        password: 'password123',
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('Invalid email address');
      }
    });

    it('should reject empty password', () => {
      const result = loginSchema.safeParse({
        email: 'user@example.com',
        password: '',
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('Password is required');
      }
    });
  });

  describe('profileEditSchema', () => {
    it('should validate valid profile data', () => {
      const result = profileEditSchema.safeParse({
        fullName: 'Jane Doe',
        email: 'jane@example.com',
        gender: 'female',
        mobileNumber: '9876543210',
        address: '123 Main Street',
        city: 'Mumbai',
      });
      expect(result.success).toBe(true);
    });

    it('should reject mobile numbers that are not exactly 10 digits', () => {
      const result = profileEditSchema.safeParse({
        fullName: 'Jane Doe',
        email: 'jane@example.com',
        gender: 'female',
        mobileNumber: '12345',
        address: '123 Main Street',
        city: 'Mumbai',
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('Mobile number must be exactly 10 digits');
      }
    });

    it('should reject names shorter than 2 characters', () => {
      const result = profileEditSchema.safeParse({
        fullName: 'J',
        email: 'jane@example.com',
        gender: 'female',
        mobileNumber: '9876543210',
        address: '123 Main Street',
        city: 'Mumbai',
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('Full name must be at least 2 characters');
      }
    });
  });

  describe('registrationSchema', () => {
    const validRegistration = {
      fullName: 'John Doe',
      email: 'john@example.com',
      gender: 'male',
      mobileNumber: '9876543210',
      address: '456 Elm Street',
      city: 'Delhi',
      password: 'password123',
      confirmPassword: 'password123',
    };

    it('should validate complete valid registration data', () => {
      const result = registrationSchema.safeParse(validRegistration);
      expect(result.success).toBe(true);
    });

    it('should reject mismatched confirm password', () => {
      const result = registrationSchema.safeParse({
        ...validRegistration,
        confirmPassword: 'differentPassword',
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Passwords don't match");
      }
    });

    it('should reject passwords shorter than 6 characters', () => {
      const result = registrationSchema.safeParse({
        ...validRegistration,
        password: '123',
        confirmPassword: '123',
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('Password must be at least 6 characters');
      }
    });
  });
});
