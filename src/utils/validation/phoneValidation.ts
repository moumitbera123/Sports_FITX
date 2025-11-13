import { PHONE_REGEX, PHONE_MIN_LENGTH, PHONE_MAX_LENGTH } from '../../constants/app';

export const validatePhoneNumber = (phoneNumber: string): { valid: boolean; error?: string } => {
  const cleaned = phoneNumber.replace(/\D/g, '');

  if (!phoneNumber || phoneNumber.trim() === '') {
    return { valid: false, error: 'Phone number is required' };
  }

  if (cleaned.length < PHONE_MIN_LENGTH) {
    return { valid: false, error: `Phone number must be at least ${PHONE_MIN_LENGTH} digits` };
  }

  if (cleaned.length > PHONE_MAX_LENGTH) {
    return { valid: false, error: `Phone number cannot exceed ${PHONE_MAX_LENGTH} digits` };
  }

  if (!PHONE_REGEX.test(phoneNumber)) {
    return { valid: false, error: 'Please enter a valid phone number' };
  }

  return { valid: true };
};

export const validateOTP = (otp: string, expectedLength: number = 6): { valid: boolean; error?: string } => {
  if (!otp || otp.trim() === '') {
    return { valid: false, error: 'OTP is required' };
  }

  if (otp.length !== expectedLength) {
    return { valid: false, error: `OTP must be ${expectedLength} digits` };
  }

  if (!/^\d+$/.test(otp)) {
    return { valid: false, error: 'OTP must contain only numbers' };
  }

  return { valid: true };
};

export const formatPhoneNumber = (phoneNumber: string): string => {
  const cleaned = phoneNumber.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  return phoneNumber;
};
