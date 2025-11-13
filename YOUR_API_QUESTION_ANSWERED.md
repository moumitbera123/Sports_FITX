# 🎓 Complete API Integration - Your Answer

## ❓ Your Question
> "When I call actual API and import in file, from which file do I make it?"

## ✅ COMPLETE ANSWER

You make API calls in **THREE separate files**, working from the bottom up:

---

## 🏗️ The 3-Layer Architecture

### Layer 1️⃣: API Service Files (src/utils/api/)
**This is where you actually call the API**

```typescript
// 📁 src/utils/api/authService.ts
import apiClient from './client';
import { API_ENDPOINTS } from './config';

class AuthService {
  async signupWithPhone(phoneNumber: string) {
    // ✅ THIS IS WHERE THE REAL API CALL HAPPENS
    const response = await apiClient.post(
      API_ENDPOINTS.AUTH.SIGNUP,
      { phoneNumber }
    );
    return response.data;
  }

  async verifyOTP(sessionId: string, otp: string) {
    // ✅ ANOTHER API CALL
    const response = await apiClient.post(
      API_ENDPOINTS.AUTH.VERIFY_OTP,
      { sessionId, otp }
    );
    return response.data;
  }
}

export default new AuthService();
```

### Layer 2️⃣: Zustand Store (src/store/)
**This is where you use the service**

```typescript
// 📁 src/store/authStore.ts
import { authService } from '../utils/api';  // ← Import service here

const useAuthStore = create<AuthStore>()(
  (set) => ({
    user: null,
    
    signupWithPhone: async (phoneNumber: string) => {
      set({ isLoading: true });
      try {
        // ✅ Call the service we created above
        const result = await authService.signupWithPhone(phoneNumber);
        return result;
      } finally {
        set({ isLoading: false });
      }
    },
  })
);
```

### Layer 3️⃣: React Component (src/screens/)
**This is where you use the store**

```typescript
// 📁 src/screens/Auth/OTPSignupScreen.tsx
import { useAuthStore } from '../../store';  // ← Import store here

export default function OTPSignupScreen() {
  const signup = useAuthStore((s) => s.signupWithPhone);
  
  const handleSignup = async () => {
    try {
      // ✅ Call the store method
      const result = await signup(phoneNumber);
      console.log('Session ID:', result.sessionId);
    } catch (error) {
      console.error('Signup failed:', error);
    }
  };
  
  return <Button title="Sign Up" onPress={handleSignup} />;
}
```

---

## 🔄 The Complete Flow

```
┌─────────────────────────────────────────────────────┐
│ Step 1: USER TAPS BUTTON IN COMPONENT              │
│ (OTPSignupScreen.tsx)                               │
└────────────────────┬────────────────────────────────┘
                     │
                     │ await signup(phoneNumber)
                     │
┌────────────────────▼────────────────────────────────┐
│ Step 2: STORE METHOD EXECUTES                       │
│ (authStore.ts)                                      │
│                                                    │
│ signupWithPhone: async (phoneNumber) => {         │
│   await authService.signupWithPhone(phoneNumber)  │
│ }                                                  │
└────────────────────┬────────────────────────────────┘
                     │
                     │ await authService.signupWithPhone()
                     │
┌────────────────────▼────────────────────────────────┐
│ Step 3: SERVICE MAKES ACTUAL API CALL              │
│ (authService.ts)                                    │
│                                                    │
│ async signupWithPhone(phoneNumber) {               │
│   await apiClient.post('/auth/signup', {...})    │
│ }                                                  │
└────────────────────┬────────────────────────────────┘
                     │
                     │ apiClient.post(url, data)
                     │
┌────────────────────▼────────────────────────────────┐
│ Step 4: HTTP CLIENT SENDS REQUEST                  │
│ (client.ts - Axios)                                │
│                                                    │
│ POST https://your-api.com/api/auth/signup         │
│ Headers: { Authorization: 'Bearer token' }        │
│ Body: { phoneNumber: '+1234567890' }              │
└────────────────────┬────────────────────────────────┘
                     │
                     │ HTTP Request
                     │
                     │ ↔
                     │
         ┌───────────▼───────────┐
         │   BACKEND API SERVER   │
         │  (Your REST API)       │
         │  (Node.js, Django...   │
         │   Java, etc.)          │
         └───────────┬───────────┘
                     │
                     │ HTTP Response
                     │
┌────────────────────▼────────────────────────────────┐
│ Step 5: RESPONSE RECEIVED                          │
│ (client.ts - Axios interceptor)                    │
│                                                    │
│ { sessionId: 'sess_123', expiresIn: 600 }         │
└────────────────────┬────────────────────────────────┘
                     │
                     │ return response.data
                     │
┌────────────────────▼────────────────────────────────┐
│ Step 6: SERVICE RETURNS RESULT                     │
│ (authService.ts)                                    │
│                                                    │
│ return { sessionId, expiresIn }                   │
└────────────────────┬────────────────────────────────┘
                     │
                     │ return result
                     │
┌────────────────────▼────────────────────────────────┐
│ Step 7: STORE STORES DATA                          │
│ (authStore.ts)                                      │
│                                                    │
│ set({ sessionId: result.sessionId })              │
└────────────────────┬────────────────────────────────┘
                     │
                     │ State updated
                     │
┌────────────────────▼────────────────────────────────┐
│ Step 8: COMPONENT RECEIVES UPDATE                  │
│ (OTPSignupScreen.tsx)                              │
│                                                    │
│ Component re-renders with new data                │
│ Navigation to OTP verification screen             │
└─────────────────────────────────────────────────────┘
```

---

## 📂 Exact File Locations

### ✅ API Calls Happen Here
```
📁 src/utils/api/
   ├── authService.ts          ← MAKE API CALLS HERE
   ├── cartService.ts          ← MAKE API CALLS HERE
   ├── client.ts               ← HTTP client (axios)
   ├── config.ts               ← API URLs & endpoints
   └── index.ts                ← Export services
```

### ✅ Services Are Used Here
```
📁 src/store/
   ├── authStore.ts            ← Import & use authService
   ├── productStore.ts         ← Import & use cartService
   └── index.ts                ← Export stores
```

### ✅ Stores Are Used Here
```
📁 src/screens/
   ├── Auth/
   │   ├── OTPSignupScreen.tsx      ← Use authStore
   │   └── OTPVerificationScreen.tsx ← Use authStore
   ├── Home.tsx                     ← Use stores
   ├── Products.tsx                 ← Use productStore
   └── Profile.tsx                  ← Use authStore
```

---

## 🎯 SUMMARY - QUICK ANSWER

| Question | Answer |
|----------|--------|
| **Where do I make API calls?** | `src/utils/api/authService.ts` (or cartService.ts, etc.) |
| **Where do I import services?** | `src/store/authStore.ts` (or productStore.ts, etc.) |
| **Where do I import stores?** | `src/screens/Auth/OTPSignupScreen.tsx` (or any component) |
| **How do I call API from component?** | Through store: `useAuthStore((s) => s.signupWithPhone)` |
| **How many files do I need?** | 3: Service → Store → Component |

---

## 📚 Available Services (Already Created!)

### authService.ts
```typescript
import { authService } from '../utils/api';

// Available methods:
authService.signupWithPhone(phoneNumber)  // POST /auth/signup
authService.verifyOTP(sessionId, otp)     // POST /auth/verify-otp
authService.logout()                      // POST /auth/logout
authService.refreshToken()                // POST /auth/refresh-token
```

### cartService.ts (Product Service)
```typescript
import { productService } from '../utils/api';

// Available methods:
productService.getAllProducts(page, limit)     // GET /products
productService.getProductById(id)              // GET /products/:id
productService.searchProducts(params)          // GET /products/search
productService.getFeaturedProducts(limit)      // GET /products/featured
```

---

## 🛠️ Creating Your Own Service

### Step 1: Create Service File
```typescript
// 📁 src/utils/api/userService.ts

import apiClient from './client';
import { API_ENDPOINTS } from './config';

class UserService {
  async getProfile() {
    const response = await apiClient.get(
      API_ENDPOINTS.USER.GET_PROFILE
    );
    return response.data;
  }

  async updateProfile(data: any) {
    const response = await apiClient.put(
      API_ENDPOINTS.USER.UPDATE_PROFILE,
      data
    );
    return response.data;
  }
}

export default new UserService();
```

### Step 2: Add to Config
```typescript
// 📁 src/utils/api/config.ts

export const API_ENDPOINTS = {
  USER: {
    GET_PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
  },
};
```

### Step 3: Export from Index
```typescript
// 📁 src/utils/api/index.ts

export { default as userService } from './userService';
```

### Step 4: Use in Store
```typescript
// 📁 src/store/userStore.ts

import { userService } from '../utils/api';

const useUserStore = create((set) => ({
  profile: null,
  
  fetchProfile: async () => {
    const profile = await userService.getProfile();
    set({ profile });
  },
}));
```

### Step 5: Use in Component
```typescript
// 📁 src/screens/ProfileScreen.tsx

import { useUserStore } from '../store';

export default function ProfileScreen() {
  const profile = useUserStore((s) => s.profile);
  const fetchProfile = useUserStore((s) => s.fetchProfile);
  
  useEffect(() => {
    fetchProfile();
  }, []);
  
  return <Text>{profile?.name}</Text>;
}
```

---

## ✨ Key Principles

### 🚫 DON'T
```typescript
// ❌ Don't call API directly in components
import axios from 'axios';

export default function HomeScreen() {
  useEffect(() => {
    axios.get('https://api.example.com/products')
      .then(r => setProducts(r.data));
  }, []);
}

// ❌ Don't import axios in screens
// ❌ Don't make HTTP requests in screens
// ❌ Don't hardcode API URLs in screens
```

### ✅ DO
```typescript
// ✅ Use services
import { productService } from '../utils/api';

// ✅ Use stores
import { useProductStore } from '../store';

// ✅ Let store handle API calls
const fetchProducts = useProductStore((s) => s.fetchProducts);

// ✅ Use store state
const products = useProductStore((s) => s.products);
```

---

## 🎓 File Dependency Chain

```
Component (Screen)
    ↑
    │ uses (useAuthStore)
    │
Zustand Store (authStore.ts)
    ↑
    │ imports (authService)
    │
API Service (authService.ts)
    ↑
    │ uses (apiClient)
    │
HTTP Client (client.ts)
    ↑
    │ uses (axios)
    │
Axios (npm package)
    ↑
    │
Backend API
```

---

## 🚀 Getting Started Now

1. **Update API URL** in `src/utils/api/config.ts`
2. **Update Endpoints** in `src/utils/api/config.ts`
3. **Services are ready** - authService.ts, cartService.ts
4. **Update stores** - Replace mocks with service calls
5. **Test** - Run app and test auth flow

---

## 📖 Read These Files Next

1. **`API_QUICK_REFERENCE.md`** ← Quick cheat sheet
2. **`API_INTEGRATION_GUIDE.md`** ← Detailed guide
3. **`API_LAYER_SETUP.md`** ← Complete setup
4. **`API_STRUCTURE_GUIDE.md`** ← Detailed explanation

---

## ✅ You Now Know

✅ Where to make API calls (service files)  
✅ Where to use services (stores)  
✅ Where to use stores (components)  
✅ How the complete flow works  
✅ How to create your own services  
✅ Best practices and patterns  

---

**You're ready to integrate real APIs!** 🎉

Start with `API_QUICK_REFERENCE.md` for daily development!
