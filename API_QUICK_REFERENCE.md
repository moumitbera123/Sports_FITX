# 🚀 API Quick Reference

## File Structure

```
src/utils/api/
├── config.ts         → API URLs & endpoints
├── client.ts         → HTTP client
├── authService.ts    → Auth API calls
├── cartService.ts    → Product API calls
└── index.ts          → Export everything
```

---

## Where to Make API Calls

### ❌ DON'T do this (directly in screens):

```typescript
// BAD - API call in screen
import axios from 'axios';

export default function HomeScreen() {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    axios.get('https://api.example.com/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);
  
  return <View>...</View>;
}
```

### ✅ DO this (use services):

```typescript
// GOOD - Use API service
import { productService } from '../utils/api';
import { useProductStore } from '../store';

export default function HomeScreen() {
  const products = useProductStore((s) => s.products);
  const fetchProducts = useProductStore((s) => s.fetchProducts);
  
  useEffect(() => {
    fetchProducts();
  }, []);
  
  return <View>...</View>;
}
```

---

## 3-Step API Integration

### Step 1: Create Service (in `src/utils/api/`)

```typescript
// src/utils/api/userService.ts
import apiClient from './client';
import { API_ENDPOINTS } from './config';

class UserService {
  async getProfile() {
    const response = await apiClient.get('/user/profile');
    return response.data;
  }
}

export default new UserService();
```

### Step 2: Update Config

```typescript
// src/utils/api/config.ts
export const API_ENDPOINTS = {
  USER: {
    PROFILE: '/user/profile',
  }
};
```

### Step 3: Use in Store

```typescript
// src/store/userStore.ts
import userService from '../utils/api/userService';

const useUserStore = create<UserStore>()(
  (set) => ({
    profile: null,
    
    fetchProfile: async () => {
      const profile = await userService.getProfile();
      set({ profile });
    },
  })
);
```

---

## Import Patterns

### From Services

```typescript
// Option 1: Import specific service
import { authService } from '../utils/api';

// Option 2: Import from index
import authService from '../utils/api/authService';

// Option 3: Import multiple
import { authService, productService } from '../utils/api';
```

### From Store

```typescript
// Single value
const user = useAuthStore((s) => s.user);

// Multiple values
const { user, logout } = useAuthStore((s) => ({
  user: s.user,
  logout: s.logout,
}));

// Method
const signup = useAuthStore((s) => s.signupWithPhone);
```

---

## Common Tasks

### Add New API Endpoint

**1. Add to config.ts:**
```typescript
export const API_ENDPOINTS = {
  NOTIFICATIONS: {
    GET_ALL: '/notifications',
    MARK_READ: '/notifications/:id/read',
  },
};
```

**2. Create service file:**
```typescript
// src/utils/api/notificationService.ts
import apiClient from './client';
import { API_ENDPOINTS } from './config';

class NotificationService {
  async getAll() {
    return await apiClient.get(API_ENDPOINTS.NOTIFICATIONS.GET_ALL);
  }
  
  async markAsRead(id: string) {
    const url = API_ENDPOINTS.NOTIFICATIONS.MARK_READ.replace(':id', id);
    return await apiClient.put(url);
  }
}

export default new NotificationService();
```

**3. Export from index.ts:**
```typescript
export { default as notificationService } from './notificationService';
```

**4. Use in store:**
```typescript
fetchNotifications: async () => {
  const res = await notificationService.getAll();
  set({ notifications: res.data });
}
```

---

### Handle API Errors

```typescript
import { ApiError } from '../utils/api';

try {
  await someApiCall();
} catch (error: any) {
  const apiError = error as ApiError;
  
  if (apiError.statusCode === 401) {
    // Unauthorized - logout user
  } else if (apiError.statusCode === 404) {
    // Not found
  } else {
    // Generic error
    console.error(apiError.message);
  }
}
```

---

### Add Custom Headers

```typescript
import apiClient from '../utils/api/client';

// Single request
const response = await apiClient.get('/endpoint', {
  headers: {
    'Custom-Header': 'value',
  },
});
```

---

### Upload Files

```typescript
import apiClient from '../utils/api/client';
import FormData from 'form-data';

const uploadPhoto = async (photoUri: string) => {
  const formData = new FormData();
  formData.append('file', {
    uri: photoUri,
    type: 'image/jpeg',
    name: 'photo.jpg',
  } as any);

  return await apiClient.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};
```

---

## File Organization Summary

| File | Contains | Used By |
|------|----------|---------|
| `config.ts` | API URLs, endpoints, headers | Services |
| `client.ts` | HTTP client, interceptors, error handling | Services |
| `authService.ts` | Auth API calls (signup, verify, logout) | authStore |
| `cartService.ts` | Product API calls | productStore |
| `index.ts` | Exports all services | Screens, Stores |

---

## Real-World Example

### Original Mock Code
```typescript
// authStore.ts - MOCK VERSION
signupWithPhone: async (phoneNumber: string) => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  return { sessionId: 'session_' + Date.now() };
}
```

### With Real API
```typescript
// authStore.ts - WITH REAL API
import { authService } from '../utils/api';

signupWithPhone: async (phoneNumber: string) => {
  return await authService.signupWithPhone(phoneNumber);
  // Now calls real backend!
}
```

That's it! Just swap out the mock with the service call.

---

## Debugging Tips

### Check API Base URL
```typescript
import { API_BASE_URL } from '../utils/api';
console.log('API URL:', API_BASE_URL);
```

### Check Sent Requests
```typescript
// In client.ts request interceptor
console.log('Request:', config.url, config.method, config.data);
```

### Check Responses
```typescript
// In client.ts response interceptor
console.log('Response:', response.status, response.data);
```

### Check Stored Token
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';
const token = await AsyncStorage.getItem('auth-token');
console.log('Token:', token);
```

---

## Summary

**API calls should be made in:** `src/utils/api/` service files  
**Services are used in:** Zustand stores  
**Stores are used in:** React components (screens)  
**Configuration is in:** `config.ts`

This keeps your code organized, testable, and maintainable! 🎯
