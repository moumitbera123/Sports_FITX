/**
 * Index file for API services
 * Export all API services from here
 */

export { default as apiClient } from './client';
export { default as authService } from './authService';
export { default as productService } from './cartService';

// Re-export config
export * from './config';

// Re-export types
export type { ApiResponse, ApiError } from './client';
export type { SignupRequest, SignupResponse, VerifyOTPRequest, VerifyOTPResponse } from './authService';
export type { Product, ProductsResponse, SearchParams } from './cartService';
