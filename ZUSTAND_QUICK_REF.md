# ⚡ Quick Reference - Zustand + AsyncStorage

## 🚀 Get Started in 3 Steps

```bash
# 1. Install
npm install

# 2. Run
npm run ios  # or npm run android

# 3. Test
# Login → Check Profile → Restart App → Should stay logged in ✅
```

---

## 📚 File Locations

| What | File |
|------|------|
| Auth state | `src/store/authStore.ts` |
| Products state | `src/store/productStore.ts` |
| Auth hook | `src/hooks/useAuth.ts` |
| Products hook | `src/hooks/useProducts.ts` |
| API endpoints | `src/store/authStore.ts` + `src/store/productStore.ts` |

---

## 🎯 Using Stores

### Auth Hook
```typescript
import { useAuth } from '../hooks';

const MyComponent = () => {
  const { user, isLoading, isSignedIn, logout } = useAuth();
  
  return <Text>{user?.name}</Text>;
};
```

### Products Hook
```typescript
import { useProducts } from '../hooks';

const MyComponent = () => {
  const { cart, addToCart, getCartTotal } = useProducts();
  
  return <Text>Cart: ${getCartTotal()}</Text>;
};
```

### Direct Store (Advanced)
```typescript
import { useAuthStore } from '../store';

const MyComponent = () => {
  const user = useAuthStore((state) => state.user);
};
```

---

## 💾 AsyncStorage Keys

- `auth-storage` - User data
- `product-storage` - Cart & favorites

---

## 🔧 Update APIs

### Auth Signup API
**File**: `src/store/authStore.ts` (line ~48)

Replace:
```typescript
await new Promise(resolve => setTimeout(resolve, 1500));
const sessionId = 'session_' + Date.now();
```

With:
```typescript
const response = await fetch('https://your-api.com/auth/signup', {
  method: 'POST',
  body: JSON.stringify({ phoneNumber }),
});
const data = await response.json();
```

### OTP Verification API
**File**: `src/store/authStore.ts` (line ~74)

Replace mock code with real API call.

---

## ✅ Testing

### Login & Persistence
```
1. Splash → Phone → OTP → Home ✅
2. Go to Profile (see user)
3. Kill app completely
4. Reopen → Should go to Home (not auth) ✅
5. Profile shows user data ✅
```

### Logout
```
1. Profile → Logout
2. Should see Phone Signup screen
3. Kill & reopen
4. Should still see auth screens ✅
```

---

## 🐛 Troubleshooting

| Issue | Fix |
|-------|-----|
| `Cannot find module 'zustand'` | Run `npm install` |
| App stuck on white | Check console errors |
| Data not persisting | Verify AsyncStorage installed |
| TypeScript errors | Run `npm install` again |

---

## 📖 Documentation

- `ZUSTAND_SETUP.md` - Step-by-step setup
- `ZUSTAND_MIGRATION.md` - Detailed guide + API reference
- `ZUSTAND_COMPLETE.md` - Full summary

---

## 🎓 Code Examples

### Add to Cart
```typescript
const { cart, addToCart } = useProducts();

<Button 
  onPress={() => addToCart(product, 2)}
  label="Add to Cart"
/>
```

### Check if Favorited
```typescript
const { isFavorited, addToFavorites } = useProducts();

<Button 
  onPress={() => addToFavorites(productId)}
  label={isFavorited(productId) ? "❤️ Favorited" : "🤍 Favorite"}
/>
```

### Get Cart Total
```typescript
const { getCartTotal, cart } = useProducts();

<Text>${getCartTotal().toFixed(2)}</Text>
```

### Logout
```typescript
const { logout } = useAuth();

<Button 
  onPress={logout}
  label="Logout"
/>
```

---

## ⚙️ Store Structure

### Auth Store State
```typescript
user: User | null
isLoading: boolean
isHydrated: boolean

Methods:
- signupWithPhone(phone)
- verifyOTP(sessionId, otp)
- logout()
```

### Product Store State
```typescript
products: Product[]
cart: CartItem[]
favorites: string[]
isLoading: boolean

Methods:
- fetchProducts()
- addToCart(product, qty)
- removeFromCart(id)
- addToFavorites(id)
- getCartTotal()
```

---

## 🔌 Create New Store

```typescript
// src/store/newStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const useNewStore = create<MyStore>()(
  persist(
    (set) => ({
      data: [],
      addData: (item) => set((state) => ({
        data: [...state.data, item]
      })),
    }),
    {
      name: 'my-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useNewStore;
```

---

## 🎨 Best Practices

1. ✅ Always use hooks for state
2. ✅ Keep stores focused (one domain)
3. ✅ Type everything with TypeScript
4. ✅ Test persistence on real devices
5. ✅ Update API endpoints before deployment

---

## 📊 Performance

- Smaller bundle size (Zustand is ~2.3KB)
- Fewer re-renders (selective subscriptions)
- Automatic persistence (no manual code)
- No context provider needed

---

## 🆘 Support

1. Check `ZUSTAND_SETUP.md` for setup issues
2. Check `ZUSTAND_MIGRATION.md` for API details
3. Check `IMPLEMENTATION_GUIDE.md` for code examples
4. Review store files for working implementations

---

**Ready to code? Start with:** `npm install && npm run ios`

