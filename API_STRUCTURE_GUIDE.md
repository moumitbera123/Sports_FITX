# 📊 API Integration Summary

## 🎯 Answer to Your Question

**"When I call actual API and import in file, from which file do I make it?"**

### ✅ Answer:
Make API calls in **3 layers**:

```
Layer 3: React Component/Screen
         └─ useAuthStore()
             
Layer 2: Zustand Store (src/store/)
         └─ authService.signupWithPhone()
             
Layer 1: API Service (src/utils/api/)
         └─ apiClient.post('/auth/signup')
```

---

## 📁 File Organization

```
✅ src/utils/api/           ← API layer (create here)
   ├── config.ts            ← URLs & endpoints
   ├── client.ts            ← HTTP client
   ├── authService.ts       ← Auth API calls
   ├── cartService.ts       ← Product API calls
   └── index.ts             ← Export all

✅ src/store/               ← State layer (use services here)
   ├── authStore.ts         ← Uses authService
   ├── productStore.ts      ← Uses cartService
   └── index.ts

✅ src/screens/             ← Component layer (use stores here)
   ├── Auth/
   ├── Home.tsx             ← Uses useAuthStore()
   └── Products.tsx         ← Uses useProductStore()
```

---

## 🔄 Data Flow

```
┌──────────────────────────────────────────────────────────┐
│                   React Component                         │
│              (HomeScreen, ProfileScreen)                  │
│                                                           │
│         const user = useAuthStore((s) => s.user)         │
└──────────────────────────┬───────────────────────────────┘
                           │
                    useAuthStore()
                           │
┌──────────────────────────▼───────────────────────────────┐
│                   Zustand Store                           │
│              (src/store/authStore.ts)                     │
│                                                           │
│   const result = await authService.signupWithPhone()    │
└──────────────────────────┬───────────────────────────────┘
                           │
               authService.signupWithPhone()
                           │
┌──────────────────────────▼───────────────────────────────┐
│                 API Service                               │
│           (src/utils/api/authService.ts)                  │
│                                                           │
│  return apiClient.post('/auth/signup', { phoneNumber }) │
└──────────────────────────┬───────────────────────────────┘
                           │
                 apiClient.post()
                           │
┌──────────────────────────▼───────────────────────────────┐
│              Axios HTTP Client                            │
│             (src/utils/api/client.ts)                     │
│                                                           │
│    Makes HTTP request with token + error handling       │
└──────────────────────────┬───────────────────────────────┘
                           │
                   HTTP Request ↔ Response
                           │
┌──────────────────────────▼───────────────────────────────┐
│                 Your Backend API                          │
│                 (REST Endpoints)                          │
└──────────────────────────────────────────────────────────┘
```

---

## 📝 Complete Example

### Step 1: Create Service

```typescript
// 📁 src/utils/api/authService.ts

import apiClient from './client';
import { API_ENDPOINTS } from './config';

class AuthService {
  async signupWithPhone(phoneNumber: string) {
    const response = await apiClient.post(
      API_ENDPOINTS.AUTH.SIGNUP,
      { phoneNumber }
    );
    return response.data;
  }
}

export default new AuthService();
```

### Step 2: Use in Store

```typescript
// 📁 src/store/authStore.ts

import { authService } from '../utils/api';

const useAuthStore = create<AuthStore>()(
  (set) => ({
    user: null,
    
    signupWithPhone: async (phoneNumber: string) => {
      const result = await authService.signupWithPhone(phoneNumber);
      return result;
    },
  })
);
```

### Step 3: Use in Component

```typescript
// 📁 src/screens/Auth/OTPSignupScreen.tsx

import { useAuthStore } from '../../store';

export default function OTPSignupScreen() {
  const signup = useAuthStore((s) => s.signupWithPhone);
  
  const handleSignup = async () => {
    const result = await signup(phoneNumber);
    console.log('Session ID:', result.sessionId);
  };
  
  return <Button title="Sign Up" onPress={handleSignup} />;
}
```

---

## 🚀 Quick Setup

### 1️⃣ Configure API URL
```typescript
// src/utils/api/config.ts
export const API_BASE_URL = 'https://your-api.com/api';
```

### 2️⃣ Update Endpoints
```typescript
// src/utils/api/config.ts
export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: '/auth/signup',
    VERIFY_OTP: '/auth/verify-otp',
  },
};
```

### 3️⃣ Create Service (Already Done!)
- ✅ `authService.ts`
- ✅ `cartService.ts`

### 4️⃣ Update Store (Replace Mocks)
```typescript
// Before (mock)
signupWithPhone: async () => {
  await delay(1500);
  return { sessionId: 'mock_' + Date.now() };
}

// After (real API)
signupWithPhone: async (phoneNumber: string) => {
  const result = await authService.signupWithPhone(phoneNumber);
  return result;
}
```

### 5️⃣ Test It!
```bash
npm run ios    # or android
```

---

## 📊 What You Have Now

| Component | Status | Location |
|-----------|--------|----------|
| API Client | ✅ Ready | `src/utils/api/client.ts` |
| Auth Service | ✅ Ready | `src/utils/api/authService.ts` |
| Product Service | ✅ Ready | `src/utils/api/cartService.ts` |
| Config | ✅ Ready | `src/utils/api/config.ts` |
| Exports | ✅ Ready | `src/utils/api/index.ts` |
| Documentation | ✅ Complete | `API_INTEGRATION_GUIDE.md` |
| Quick Reference | ✅ Complete | `API_QUICK_REFERENCE.md` |

---

## 💡 Key Points

✅ **Never import axios directly in screens**
- Use services instead

✅ **Services only make API calls**
- No business logic

✅ **Stores contain business logic**
- Call services, update state

✅ **Components use store selectors**
- Don't call services directly

✅ **Config in one place**
- Update `API_BASE_URL` once

✅ **Token handled automatically**
- Stored after login
- Sent with every request
- Cleared on logout

---

## 🎯 Next Steps

1. Read `API_QUICK_REFERENCE.md` ← **START HERE!**
2. Read `API_INTEGRATION_GUIDE.md` ← Detailed guide
3. Update `API_BASE_URL` in `config.ts`
4. Test with your real API
5. Done! 🎉

---

## 📞 Common Questions

**Q: Where do I make API calls?**  
A: In service files in `src/utils/api/`

**Q: How do I use the API in my component?**  
A: Through Zustand store selectors

**Q: How do I add a new API endpoint?**  
A: Create service → Use in store → Use in component

**Q: How do tokens work?**  
A: Automatically stored/sent after login, cleared on logout

**Q: Can I call API directly in components?**  
A: Not recommended. Use stores instead.

---

**Everything is ready! Start using your API layer now!** 🚀
