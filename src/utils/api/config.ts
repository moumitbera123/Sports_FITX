/**
 * API Configuration
 * Centralized API settings and constants
 */

// Your actual API base URL (replace with your real backend)
export const API_BASE_URL = 'https://your-api.com/api';

// API timeout in milliseconds
export const API_TIMEOUT = 30000;

// API endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    SIGNUP: '/auth/signup',
    VERIFY_OTP: '/auth/verify-otp',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh-token',
  },

  // Product endpoints
  PRODUCTS: {
    GET_ALL: '/products',
    GET_BY_ID: '/products/:id',
    SEARCH: '/products/search',
    GET_FEATURED: '/products/featured',
  },

  // Cart endpoints
  CART: {
    GET: '/cart',
    ADD_ITEM: '/cart/items',
    REMOVE_ITEM: '/cart/items/:id',
    UPDATE_QUANTITY: '/cart/items/:id',
    CHECKOUT: '/cart/checkout',
  },

  // User endpoints
  USER: {
    GET_PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
    GET_ORDERS: '/user/orders',
    GET_ORDER: '/user/orders/:id',
  },

  // Favorites endpoints
  FAVORITES: {
    GET_ALL: '/favorites',
    ADD: '/favorites',
    REMOVE: '/favorites/:id',
  },
};

// API Headers
export const getDefaultHeaders = (token?: string) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};

// Error messages
export const API_ERRORS = {
  NETWORK: 'Network error. Please check your connection.',
  TIMEOUT: 'Request timeout. Please try again.',
  UNAUTHORIZED: 'Unauthorized. Please login again.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'Resource not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNKNOWN: 'An unexpected error occurred.',
};
