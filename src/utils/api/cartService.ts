/**
 * Product Service
 * All product-related API calls
 */

import apiClient from './client';
import { API_ENDPOINTS } from './config';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
}

export interface SearchParams {
  query: string;
  page?: number;
  limit?: number;
  sortBy?: string;
}

class ProductService {
  /**
   * Get all products
   */
  async getAllProducts(page: number = 1, limit: number = 20): Promise<ProductsResponse> {
    const response = await apiClient.get<ProductsResponse>(
      API_ENDPOINTS.PRODUCTS.GET_ALL,
      {
        params: { page, limit },
      }
    );
    return response.data;
  }

  /**
   * Get product by ID
   */
  async getProductById(id: string): Promise<Product> {
    const url = API_ENDPOINTS.PRODUCTS.GET_BY_ID.replace(':id', id);
    const response = await apiClient.get<Product>(url);
    return response.data;
  }

  /**
   * Search products
   */
  async searchProducts(params: SearchParams): Promise<ProductsResponse> {
    const response = await apiClient.get<ProductsResponse>(
      API_ENDPOINTS.PRODUCTS.SEARCH,
      {
        params,
      }
    );
    return response.data;
  }

  /**
   * Get featured products
   */
  async getFeaturedProducts(limit: number = 10): Promise<Product[]> {
    const response = await apiClient.get<Product[]>(
      API_ENDPOINTS.PRODUCTS.GET_FEATURED,
      {
        params: { limit },
      }
    );
    return response.data;
  }
}

export default new ProductService();
