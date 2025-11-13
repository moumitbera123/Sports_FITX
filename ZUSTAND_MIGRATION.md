# 🚀 Zustand + AsyncStorage Migration Guide

## ✅ What Has Been Done

Your Sports FitX app has been upgraded from Context API to **Zustand** with **AsyncStorage** persistence!

### 📦 Installed Packages
```bash
npm install zustand @react-native-async-storage/async-storage
```

### 📁 New Structure

```
src/
├── store/                    # ⭐ NEW: Zustand stores
│   ├── authStore.ts         # Auth state with AsyncStorage
│   ├── productStore.ts      # Product/Cart state with AsyncStorage
│   └── index.ts             # Store exports
│
├── hooks/                   # ⭐ UPDATED: Custom hooks
│   ├── useAuth.ts          # Auth hook (wrapper around Zustand)
│   ├── useProducts.ts      # Products hook (wrapper around Zustand)
│   └── index.ts
│
└── context/                 # ⚠️ DEPRECATED: Old Context API
    └── (Can be removed later)
```

---

## 🔄 What Changed

### Before (Context API)
```typescript
import { useAuth } from '../context';

function MyComponent() {
  const { user, logout } = useAuth();
}
```

### After (Zustand)
```typescript
import { useAuth } from '../hooks';

function MyComponent() {
  const { user, logout } = useAuth();
}
```

**Notice**: The usage is **almost the same**, but now it uses Zustand under the hood!

---

## 📊 Store Structure

### 1. **Auth Store** (`src/store/authStore.ts`)

Manages user authentication state and persists to AsyncStorage.

```typescript
interface AuthStore {
  // State
  user: User | null;
  isLoading: boolean;
  isHydrated: boolean;
  
  // Methods
  signupWithPhone(phone: string): Promise<{ sessionId }>
  verifyOTP(sessionId: string, otp: string): Promise<void>
  logout(): Promise<void>
  
  // Setters
  setUser(user: User | null): void
  setIsLoading(bool): void
  setIsHydrated(bool): void
  
  // Computed
  isSignedIn(): boolean
}
```

**What Gets Persisted to AsyncStorage:**
- `user` (user data with token)

---

### 2. **Product Store** (`src/store/productStore.ts`)

Manages products, shopping cart, and favorites with AsyncStorage persistence.

```typescript
interface ProductStore {
  // State
  products: Product[]
  cart: CartItem[]
  favorites: string[]
  isLoading: boolean
  
  // Methods
  fetchProducts(): Promise<void>
  addToCart(product, quantity?): void
  removeFromCart(productId): void
  updateCartQuantity(productId, quantity): void
  clearCart(): void
  addToFavorites(productId): void
  removeFromFavorites(productId): void
  
  // Computed
  getCartTotal(): number
  getCartItemCount(): number
  isFavorited(productId): boolean
}
```

**What Gets Persisted to AsyncStorage:**
- `cart` (shopping cart items)
- `favorites` (favorited product IDs)

---

## 🪝 Using the Hooks

### Auth Hook

```typescript
import { useAuth } from '../hooks';

function LoginScreen() {
  const { 
    user,              // User | null
    isLoading,         // boolean
    isSignedIn,        // boolean
    signupWithPhone,   // (phone) => Promise
    verifyOTP,         // (sessionId, otp) => Promise
    logout,            // () => Promise
  } = useAuth();

  return (
    <View>
      {isSignedIn ? (
        <Text>Welcome {user?.name}</Text>
      ) : (
        <Text>Please sign up</Text>
      )}
    </View>
  );
}
```

### Products Hook

```typescript
import { useProducts } from '../hooks';

function ProductsScreen() {
  const {
    products,         // Product[]
    cart,            // CartItem[]
    favorites,       // string[]
    isLoading,       // boolean
    fetchProducts,   // () => Promise
    addToCart,       // (product, qty) => void
    removeFromCart,  // (productId) => void
    getCartTotal,    // () => number
    getCartItemCount, // () => number
    addToFavorites,  // (productId) => void
    isFavorited,     // (productId) => boolean
  } = useProducts();

  return (
    <FlatList
      data={products}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => addToCart(item)}>
          <Text>{item.name} - ${item.price}</Text>
        </TouchableOpacity>
      )}
    />
  );
}
```

---

## 💾 AsyncStorage Persistence

### What Gets Saved?

**Auth Store** (stored as `auth-storage`):
```json
{
  "user": {
    "phoneNumber": "+1234567890",
    "userId": "user_123",
    "name": "John Doe",
    "authToken": "token_xyz"
  }
}
```

**Product Store** (stored as `product-storage`):
```json
{
  "cart": [
    {
      "id": "1",
      "name": "Running Shoes",
      "price": 120,
      "quantity": 2
    }
  ],
  "favorites": ["1", "3", "5"]
}
```

### Auto-Save Features

- User data persists when they login
- User data clears when they logout
- Cart items persist across app restarts
- Favorites persist across app restarts

### Manual Access to AsyncStorage

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Get auth data
const authData = await AsyncStorage.getItem('auth-storage');

// Get product data
const productData = await AsyncStorage.getItem('product-storage');

// Clear all
await AsyncStorage.clear();
```

---

## 🔧 Modifying the Stores

### Adding New State

**Example: Add user preferences**

```typescript
// In authStore.ts, add to AuthStore interface:
interface AuthStore {
  // ... existing
  preferences?: {
    theme: 'light' | 'dark';
    language: string;
  };
  
  setPreferences: (prefs) => void;
}

// In the store creator:
setPreferences: (preferences) => {
  set({ preferences });
}

// In persistence config:
partialize: (state) => ({
  user: state.user,
  preferences: state.preferences,  // Add this
})
```

### Adding New Methods

**Example: Add search functionality**

```typescript
// In productStore.ts:
interface ProductStore {
  // ... existing
  searchProducts: (query: string) => Product[];
}

// In the store creator:
searchProducts: (query: string) => {
  const { products } = get();
  return products.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase())
  );
}
```

---

## 🧪 Testing the Persistence

### Test 1: Login Persistence
```
1. Run app
2. Login with phone + OTP
3. Navigate to Profile (see user data)
4. Kill app completely
5. Relaunch app
6. Should go directly to Home (not auth screens)
7. Profile should show saved user data ✅
```

### Test 2: Cart Persistence
```
1. Add products to cart
2. Close app
3. Reopen app
4. Cart should still have items ✅
```

### Test 3: Favorites Persistence
```
1. Favorite some products
2. Close app
3. Reopen app
4. Favorites should still be there ✅
```

### Test 4: Logout Clears Auth
```
1. Login
2. Logout
3. Should see auth screens
4. App restart should show auth screens (user cleared) ✅
```

---

## 🚨 Common Issues & Solutions

### Issue: Store not persisting
**Solution**: Make sure `partialize` includes the state you want to save
```typescript
partialize: (state) => ({
  user: state.user,  // ✅ Will persist
  isLoading: state.isLoading,  // ❌ Should NOT persist
})
```

### Issue: App hydrating too long
**Solution**: App waits for AsyncStorage. For faster load, show splash during hydration
```typescript
// Already implemented in App.tsx
if (!isReady) {
  return null; // Shows splash
}
```

### Issue: Data not updating UI
**Solution**: Zustand uses shallow equality. For nested objects:
```typescript
// ❌ Wrong
set({ user: { ...user, name: 'New' } });

// ✅ Correct
set({ user: { ...get().user, name: 'New' } });
```

### Issue: TypeScript errors with parameters
**Solution**: Explicitly type parameters
```typescript
// ❌ Wrong
const hook = create((set) => ({ /* ... */ }));

// ✅ Correct
const hook = create<MyStore>((set) => ({ /* ... */ }));
```

---

## 📚 API Reference

### useAuthStore (Direct)
```typescript
import { useAuthStore } from '../store';

const store = useAuthStore();
```

### useAuth Hook (Recommended)
```typescript
import { useAuth } from '../hooks';

const { user, isSignedIn, logout } = useAuth();
```

### useProductStore (Direct)
```typescript
import { useProductStore } from '../store';

const store = useProductStore();
```

### useProducts Hook (Recommended)
```typescript
import { useProducts } from '../hooks';

const { cart, addToCart, getCartTotal } = useProducts();
```

---

## 🔌 Connecting Real APIs

### Update Auth API

**File**: `src/store/authStore.ts`

```typescript
signupWithPhone: async (phoneNumber: string) => {
  try {
    set({ isLoading: true });
    
    // Real API call
    const response = await fetch('https://api.example.com/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNumber }),
    });
    
    const data = await response.json();
    return { sessionId: data.sessionId };
  } catch (error) {
    set({ isLoading: false });
    throw error;
  }
}
```

### Update Product API

**File**: `src/store/productStore.ts`

```typescript
fetchProducts: async () => {
  try {
    set({ isLoading: true });
    
    // Real API call
    const response = await fetch('https://api.example.com/products');
    const data = await response.json();
    
    set({ products: data });
  } catch (error) {
    set({ isLoading: false });
    throw error;
  }
}
```

---

## ✨ Benefits of Zustand + AsyncStorage

| Feature | Before (Context) | After (Zustand) |
|---------|-----------------|-----------------|
| **Boilerplate** | High | Low ✅ |
| **Performance** | Medium | High ✅ |
| **Persistence** | Manual (AsyncStorage) | Automatic ✅ |
| **DevTools** | No | Yes (Redux DevTools) ✅ |
| **Bundle Size** | Larger | Smaller ✅ |
| **Learning Curve** | Medium | Easy ✅ |
| **Re-renders** | More | Fewer ✅ |

---

## 🎯 Next Steps

1. ✅ Run `npm install` to install dependencies
2. ✅ Test auth flow (login, logout, restart)
3. ✅ Test cart persistence
4. ✅ Replace mock APIs with real endpoints
5. ✅ Add more stores as needed
6. ✅ Deploy to stores

---

## 📖 More Info

- [Zustand Docs](https://github.com/pmndrs/zustand)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/)
- [Example Store Usage](./IMPLEMENTATION_GUIDE.md)

---

## ⚡ Pro Tips

1. **Create separate stores** for different domains (auth, products, user settings)
2. **Use hooks** instead of direct store imports for better testing
3. **Keep mutations simple** - Zustand handles complex state updates
4. **Use selectors** to avoid unnecessary re-renders:
   ```typescript
   // Only updates when user changes
   const user = useAuth(state => state.user);
   ```
5. **Test persistence** on real devices before deployment

---

**Your app now has production-ready state management! 🚀**

Next: Connect real APIs and add more features!
