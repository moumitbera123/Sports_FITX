# 🌐 API Integration Guide

## Overview

This guide explains how to integrate real APIs into your Sports FitX app using the professional API layer structure.

---

## 📁 Project Structure

```
src/utils/api/
├── config.ts          # API configuration & endpoints
├── client.ts          # HTTP client (axios wrapper)
├── authService.ts     # Auth API calls
├── cartService.ts     # Product & cart API calls
└── index.ts           # Export all services
```

---

## 🔧 Configuration Setup

### Step 1: Update API Base URL

**File**: `src/utils/api/config.ts`

```typescript
// Change this to your actual API URL
export const API_BASE_URL = 'https://your-api.com/api';
```

**Examples**:
```typescript
// Development
export const API_BASE_URL = 'http://localhost:3000/api';

// Production
export const API_BASE_URL = 'https://api.sportsfitx.com/api';

// Staging
export const API_BASE_URL = 'https://staging-api.sportsfitx.com/api';
```

### Step 2: Update API Endpoints

**File**: `src/utils/api/config.ts`

Update the `API_ENDPOINTS` object with your actual endpoint paths:

```typescript
export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: '/auth/signup',              // POST /api/auth/signup
    VERIFY_OTP: '/auth/verify-otp',      // POST /api/auth/verify-otp
    LOGOUT: '/auth/logout',              // POST /api/auth/logout
  },
  // ... more endpoints
};
```

---

## 📚 API Services

### Auth Service

**File**: `src/utils/api/authService.ts`

#### Sign up with phone

```typescript
import { authService } from '../utils/api';

// In your signup screen
const handleSignup = async (phoneNumber: string) => {
  try {
    const result = await authService.signupWithPhone(phoneNumber);
    console.log('Session ID:', result.sessionId);
    // Navigate to OTP verification
  } catch (error) {
    console.error('Signup error:', error);
  }
};
```

#### Verify OTP

```typescript
import { authService } from '../utils/api';

// In your OTP verification screen
const handleVerifyOTP = async (sessionId: string, otp: string) => {
  try {
    const result = await authService.verifyOTP(sessionId, otp);
    console.log('User:', result.user);
    console.log('Token:', result.accessToken);
    // Save user to store
  } catch (error) {
    console.error('OTP verification error:', error);
  }
};
```

#### Logout

```typescript
import { authService } from '../utils/api';

const handleLogout = async () => {
  try {
    await authService.logout();
    // Clear user from store
  } catch (error) {
    console.error('Logout error:', error);
  }
};
```

---

### Product Service

**File**: `src/utils/api/cartService.ts`

#### Get all products

```typescript
import { productService } from '../utils/api';

const handleFetchProducts = async () => {
  try {
    const result = await productService.getAllProducts(1, 20);
    console.log('Products:', result.products);
    // Save to store
  } catch (error) {
    console.error('Fetch products error:', error);
  }
};
```

#### Get product details

```typescript
const handleGetProduct = async (productId: string) => {
  try {
    const product = await productService.getProductById(productId);
    console.log('Product:', product);
  } catch (error) {
    console.error('Get product error:', error);
  }
};
```

#### Search products

```typescript
const handleSearch = async (query: string) => {
  try {
    const result = await productService.searchProducts({
      query,
      page: 1,
      limit: 20,
      sortBy: 'relevance',
    });
    console.log('Search results:', result.products);
  } catch (error) {
    console.error('Search error:', error);
  }
};
```

---

## 🏪 Integration with Zustand Store

### Update Auth Store

**File**: `src/store/authStore.ts`

Replace mock implementation with real API calls:

```typescript
import { authService } from '../utils/api';

export interface AuthStore {
  // ... state ...
  signupWithPhone: (phoneNumber: string) => Promise<{ sessionId: string }>;
  verifyOTP: (sessionId: string, otp: string) => Promise<void>;
  logout: () => Promise<void>;
}

const useAuthStore = create<AuthStore>()(
  persist(
    (set, get): AuthStore => ({
      // ... initial state ...

      // Auth Methods - NOW USING REAL API
      signupWithPhone: async (phoneNumber: string) => {
        try {
          set({ isLoading: true });
          
          // Call real API
          const result = await authService.signupWithPhone(phoneNumber);
          
          return result; // Returns { sessionId }
        } catch (error: any) {
          console.error('Signup error:', error.message);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      verifyOTP: async (sessionId: string, otp: string) => {
        try {
          set({ isLoading: true });
          
          // Call real API
          const result = await authService.verifyOTP(sessionId, otp);
          
          // Save user to store
          set({ user: result.user });
        } catch (error: any) {
          console.error('OTP error:', error.message);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        try {
          set({ isLoading: true });
          
          // Call real API
          await authService.logout();
          
          // Clear user
          set({ user: null });
        } catch (error: any) {
          console.error('Logout error:', error.message);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state: AuthStore) => ({
        user: state.user,
      }),
    }
  )
);
```

### Update Product Store

**File**: `src/store/productStore.ts`

Replace mock implementation with real API calls:

```typescript
import { productService } from '../utils/api';

export interface ProductStore {
  // ... state ...
  fetchProducts: () => Promise<void>;
}

const useProductStore = create<ProductStore>()(
  persist(
    (set, get): ProductStore => ({
      // ... initial state ...

      fetchProducts: async () => {
        try {
          set({ isLoading: true });
          
          // Call real API
          const result = await productService.getAllProducts(1, 50);
          
          set({ products: result.products });
        } catch (error: any) {
          console.error('Fetch products error:', error.message);
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: 'product-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state: ProductStore) => ({
        cart: state.cart,
        favorites: state.favorites,
      }),
    }
  )
);
```

---

## 🔐 Authentication Flow with Real API

### Complete Flow Example

```typescript
// 1. Import services
import { authService, apiClient } from '../utils/api';
import { useAuthStore } from '../store';

// 2. Sign up
const signup = useAuthStore((s) => s.signupWithPhone);
const result = await signup(phoneNumber);
// Returns: { sessionId, expiresIn }

// 3. Verify OTP
const verify = useAuthStore((s) => s.verifyOTP);
await verify(sessionId, otp);
// Stores user and tokens automatically

// 4. API client is now authenticated
// All subsequent requests automatically include token

// 5. Logout
const logout = useAuthStore((s) => s.logout);
await logout();
// Tokens cleared, user nullified
```

---

## 🛡️ Error Handling

### Types of Errors

```typescript
import { ApiError } from '../utils/api';

try {
  await authService.signupWithPhone(phoneNumber);
} catch (error: any) {
  const apiError = error as ApiError;
  
  switch (apiError.message) {
    case 'Network error. Please check your connection.':
      // Show network error
      break;
    case 'Request timeout. Please try again.':
      // Show timeout error
      break;
    case 'Unauthorized. Please login again.':
      // Clear token and redirect to login
      break;
    default:
      // Show generic error
      console.error(apiError.message);
  }
}
```

---

## 📡 API Client Features

### Auto Token Refresh

The API client automatically:
1. Attaches `Authorization: Bearer <token>` to all requests
2. Handles 401 responses by clearing tokens
3. Supports custom headers and configs

```typescript
// API client automatically handles authentication
const response = await apiClient.get('/protected-route');
// Token is automatically included in headers
```

### Interceptors

The API client includes interceptors that:
- **Request**: Attach authentication token
- **Response**: Handle errors and token expiration

```typescript
// Request interceptor
// Automatically adds: Authorization: Bearer token

// Response interceptor
// If 401: clears token and triggers logout
```

---

## 🧪 Example: Complete Screen Integration

```typescript
// screens/Auth/OTPSignupScreen.tsx
import React, { useState } from 'react';
import { View } from 'react-native';
import { useAuthStore } from '../../store';
import { TextInput, Button } from '../../components/Common';

export default function OTPSignupScreen({ navigation }: any) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const signupWithPhone = useAuthStore((s) => s.signupWithPhone);
  const isLoading = useAuthStore((s) => s.isLoading);

  const handleSignup = async () => {
    try {
      setError('');
      const result = await signupWithPhone(phone);
      
      // Navigate to OTP verification with sessionId
      navigation.navigate('OTPVerification', {
        sessionId: result.sessionId,
        phoneNumber: phone,
      });
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    }
  };

  return (
    <View>
      <TextInput
        label="Phone Number"
        value={phone}
        onChangeText={setPhone}
        error={error}
        editable={!isLoading}
      />
      <Button
        title="Continue"
        onPress={handleSignup}
        loading={isLoading}
        disabled={!phone}
      />
    </View>
  );
}
```

---

## 📋 Checklist for API Integration

- [ ] Update `API_BASE_URL` in `config.ts`
- [ ] Update `API_ENDPOINTS` in `config.ts`
- [ ] Update `authService.ts` methods if endpoints differ
- [ ] Update `cartService.ts` methods if endpoints differ
- [ ] Update `authStore.ts` to use real API calls
- [ ] Update `productStore.ts` to use real API calls
- [ ] Test signup and OTP verification
- [ ] Test token persistence across app restart
- [ ] Test logout clears tokens
- [ ] Test protected route access with token

---

## 🐛 Common Issues

### Issue: "Cannot find module 'axios'"
**Solution**: Run `npm install axios`

### Issue: Token not being sent
**Solution**: Make sure `authService.verifyOTP()` is called first to store token

### Issue: 401 errors even with token
**Solution**: Check that token format matches API requirement (usually `Bearer token`)

### Issue: CORS errors
**Solution**: Ensure your backend allows requests from your app domain

---

## 📚 Additional Resources

- [Axios Documentation](https://axios-http.com/)
- [React Native Networking](https://reactnative.dev/docs/network)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage/)
- [Zustand Docs](https://github.com/pmndrs/zustand)

---

**Happy API integrating!** 🚀
