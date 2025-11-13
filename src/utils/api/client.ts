/**
 * API Client
 * Main HTTP client for making API requests
 */

import axios, { AxiosInstance, AxiosError, AxiosResponse } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL, API_TIMEOUT, getDefaultHeaders, API_ERRORS } from './config';

// Response interface
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  statusCode: number;
}

// Error interface
export interface ApiError {
  message: string;
  statusCode?: number;
  originalError?: AxiosError;
}

class ApiClient {
  private client: AxiosInstance;
  private authToken: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: API_TIMEOUT,
      headers: getDefaultHeaders(),
    });

    // Add request interceptor
    this.client.interceptors.request.use(
      async (config: any) => {
        // Attach auth token if available
        const token = await AsyncStorage.getItem('auth-token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error: any) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor
    this.client.interceptors.response.use(
      (response: any) => {
        return response;
      },
      async (error: AxiosError) => {
        // Handle 401 Unauthorized
        if (error.response?.status === 401) {
          // Clear stored token and trigger logout
          await AsyncStorage.removeItem('auth-token');
          // You can dispatch a logout action here if needed
        }

        return Promise.reject(error);
      }
    );
  }

  /**
   * GET request
   */
  async get<T>(
    url: string,
    config?: any
  ): Promise<ApiResponse<T>> {
    try {
      const response: AxiosResponse<T> = await this.client.get(url, config);
      return {
        success: true,
        data: response.data,
        statusCode: response.status,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * POST request
   */
  async post<T>(
    url: string,
    data?: any,
    config?: any
  ): Promise<ApiResponse<T>> {
    try {
      const response: AxiosResponse<T> = await this.client.post(url, data, config);
      return {
        success: true,
        data: response.data,
        statusCode: response.status,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * PUT request
   */
  async put<T>(
    url: string,
    data?: any,
    config?: any
  ): Promise<ApiResponse<T>> {
    try {
      const response: AxiosResponse<T> = await this.client.put(url, data, config);
      return {
        success: true,
        data: response.data,
        statusCode: response.status,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * PATCH request
   */
  async patch<T>(
    url: string,
    data?: any,
    config?: any
  ): Promise<ApiResponse<T>> {
    try {
      const response: AxiosResponse<T> = await this.client.patch(url, data, config);
      return {
        success: true,
        data: response.data,
        statusCode: response.status,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * DELETE request
   */
  async delete<T>(
    url: string,
    config?: any
  ): Promise<ApiResponse<T>> {
    try {
      const response: AxiosResponse<T> = await this.client.delete(url, config);
      return {
        success: true,
        data: response.data,
        statusCode: response.status,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Handle API errors
   */
  private handleError(error: any): ApiError {
    if (axios.isAxiosError(error)) {
      const statusCode = error.response?.status;
      let message = API_ERRORS.UNKNOWN;

      if (!error.response) {
        message = API_ERRORS.NETWORK;
      } else if (error.code === 'ECONNABORTED') {
        message = API_ERRORS.TIMEOUT;
      } else if (statusCode === 401) {
        message = API_ERRORS.UNAUTHORIZED;
      } else if (statusCode === 403) {
        message = API_ERRORS.FORBIDDEN;
      } else if (statusCode === 404) {
        message = API_ERRORS.NOT_FOUND;
      } else if (statusCode === 500) {
        message = API_ERRORS.SERVER_ERROR;
      } else {
        message = (error.response?.data as any)?.message || API_ERRORS.UNKNOWN;
      }

      return {
        message,
        statusCode,
        originalError: error,
      };
    }

    return {
      message: API_ERRORS.UNKNOWN,
      originalError: error,
    };
  }

  /**
   * Set auth token
   */
  setAuthToken(token: string) {
    this.authToken = token;
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  /**
   * Clear auth token
   */
  clearAuthToken() {
    this.authToken = null;
    delete this.client.defaults.headers.common['Authorization'];
  }
}

// Export singleton instance
export default new ApiClient();
