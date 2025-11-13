/**
 * Auth Service
 * All authentication-related API calls
 */

import apiClient from './client';
import { API_ENDPOINTS } from './config';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SignupRequest {
  phoneNumber: string;
}

export interface SignupResponse {
  sessionId: string;
  expiresIn: number;
}

export interface VerifyOTPRequest {
  sessionId: string;
  otp: string;
}

export interface VerifyOTPResponse {
  user: {
    userId: string;
    phoneNumber: string;
    name?: string;
  };
  accessToken: string;
  refreshToken: string;
}

class AuthService {
  /**
   * Sign up with phone number
   */
  async signupWithPhone(phoneNumber: string): Promise<SignupResponse> {
    const response = await apiClient.post<SignupResponse>(
      API_ENDPOINTS.AUTH.SIGNUP,
      { phoneNumber }
    );
    return response.data;
  }

  /**
   * Verify OTP and login
   */
  async verifyOTP(sessionId: string, otp: string): Promise<VerifyOTPResponse> {
    const response = await apiClient.post<VerifyOTPResponse>(
      API_ENDPOINTS.AUTH.VERIFY_OTP,
      { sessionId, otp }
    );

    // Store tokens
    const { accessToken, refreshToken } = response.data;
    await AsyncStorage.setItem('auth-token', accessToken);
    await AsyncStorage.setItem('refresh-token', refreshToken);

    // Set token in API client
    apiClient.setAuthToken(accessToken);

    return response.data;
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } finally {
      // Clear tokens regardless of API response
      await AsyncStorage.removeItem('auth-token');
      await AsyncStorage.removeItem('refresh-token');
      apiClient.clearAuthToken();
    }
  }

  /**
   * Refresh access token
   */
  async refreshToken(): Promise<string> {
    const refreshToken = await AsyncStorage.getItem('refresh-token');
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiClient.post<{ accessToken: string }>(
      API_ENDPOINTS.AUTH.REFRESH_TOKEN,
      { refreshToken }
    );

    const { accessToken } = response.data;
    await AsyncStorage.setItem('auth-token', accessToken);
    apiClient.setAuthToken(accessToken);

    return accessToken;
  }
}

export default new AuthService();
