# 🎯 Setup Instructions - Zustand + AsyncStorage

## Step 1: Install Dependencies

```bash
cd /Users/moumitbera/Desktop/Sports_Fitx

npm install
```

This will install:
- ✅ `zustand` - State management
- ✅ `@react-native-async-storage/async-storage` - Local persistence

Wait for installation to complete (takes 2-5 minutes).

---

## Step 2: Verify Installation

Check that packages are installed:

```bash
npm list zustand @react-native-async-storage/async-storage
```

You should see output like:
```
├── @react-native-async-storage/async-storage@1.23.1
├── zustand@4.4.7
```

---

## Step 3: Run the App

### iOS
```bash
npm run ios
```

### Android
```bash
npm run android
```

**Note**: First build takes longer (5-10 minutes). Subsequent runs are faster.

---

## Step 4: Test the Auth Flow

### Test Scenario 1: Fresh Login
```
1. App shows Splash Screen (2 seconds)
2. Enter phone number: +1 (555) 123-4567
3. Click "Next"
4. Enter OTP: 123456 (any 6 digits)
5. Click "Verify"
6. See Home screen ✅
7. Go to Profile → Should show user info ✅
```

### Test Scenario 2: Data Persistence
```
1. Login (do Test Scenario 1)
2. Go to Profile
3. Add something to cart (future feature)
4. Kill app (swipe up or close in simulator)
5. Relaunch app
6. App should go directly to Home (not auth screens) ✅
7. Profile should show your user data ✅
8. Cart should have items (when added) ✅
```

### Test Scenario 3: Logout
```
1. Go to Profile screen
2. Click "Logout" button
3. Should see Phone Signup screen again ✅
4. Kill and relaunch app
5. Should still see auth screens (login data cleared) ✅
```

---

## Step 5: Customize for Your API

### 5A. Update Phone Signup API

**File**: `src/store/authStore.ts`

Find this section:
```typescript
signupWithPhone: async (phoneNumber: string) => {
  try {
    set({ isLoading: true });

    // Mock API call - Replace with your actual API
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate mock session ID
    const sessionId = 'session_' + Date.now();

    return { sessionId };
  } catch (error) {
    set({ isLoading: false });
    throw error;
  }
}
```

Replace with your API:
```typescript
signupWithPhone: async (phoneNumber: string) => {
  try {
    set({ isLoading: true });

    const response = await fetch('https://your-api.com/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNumber }),
    });

    if (!response.ok) throw new Error('Signup failed');
    
    const data = await response.json();
    return { sessionId: data.sessionId };
  } catch (error) {
    set({ isLoading: false });
    throw error;
  }
}
```

### 5B. Update OTP Verification API

**File**: `src/store/authStore.ts`

Find this section:
```typescript
verifyOTP: async (sessionId: string, otp: string) => {
  try {
    set({ isLoading: true });

    // Mock API call - Replace with your actual API
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock user creation with auth token
    const newUser: User = {
      phoneNumber: '+1234567890',
      userId: 'user_' + Date.now(),
      name: 'Sports User',
      authToken: 'token_' + Date.now(),
    };

    set({ user: newUser });
  } catch (error) {
    set({ isLoading: false });
    throw error;
  } finally {
    set({ isLoading: false });
  }
}
```

Replace with your API:
```typescript
verifyOTP: async (sessionId: string, otp: string) => {
  try {
    set({ isLoading: true });

    const response = await fetch('https://your-api.com/auth/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, otp }),
    });

    if (!response.ok) throw new Error('OTP verification failed');
    
    const data = await response.json();
    
    const newUser: User = {
      phoneNumber: data.phoneNumber,
      userId: data.userId,
      name: data.name,
      authToken: data.authToken,
    };

    set({ user: newUser });
  } catch (error) {
    set({ isLoading: false });
    throw error;
  } finally {
    set({ isLoading: false });
  }
}
```

---

## Step 6: Test with Real API

After updating APIs, test again:

```
1. Restart app
2. Try login with your API
3. Check if user data is saved
4. Verify persistence after app restart
5. Test logout
```

---

## Step 7: (Optional) Clear AsyncStorage During Testing

Sometimes you want to clear saved data while testing:

**Option A**: Via code
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Clear everything
await AsyncStorage.clear();

// Or specific store
await AsyncStorage.removeItem('auth-storage');
await AsyncStorage.removeItem('product-storage');
```

**Option B**: Reinstall app
```bash
# iOS
npm run ios -- --clean

# Android
npm run android -- --clean
```

---

## 📚 File Locations Reference

| What | Where |
|------|-------|
| Auth logic | `src/store/authStore.ts` |
| Products logic | `src/store/productStore.ts` |
| Auth hook | `src/hooks/useAuth.ts` |
| Products hook | `src/hooks/useProducts.ts` |
| App setup | `App.tsx` |
| Navigation | `src/navigation/Appnavigator.tsx` |

---

## ✅ Verification Checklist

- [ ] Dependencies installed (`npm install` succeeded)
- [ ] App runs without errors
- [ ] Splash screen appears
- [ ] Auth flow works (signup → OTP → home)
- [ ] User data shows in Profile
- [ ] Logout works
- [ ] Data persists after app restart
- [ ] API calls are successful (after updating endpoints)

---

## 🚨 Troubleshooting

### Issue: "Cannot find module 'zustand'"
**Solution**: Run `npm install` again
```bash
npm install
```

### Issue: "AsyncStorage not found"
**Solution**: Run pod install (iOS)
```bash
cd ios && pod install && cd ..
npm run ios
```

### Issue: App stuck on white screen
**Solution**: Check console errors
- **iOS**: Xcode → Product → Scheme → Edit Scheme → Run → Console
- **Android**: Run `adb logcat | grep RN`

### Issue: Data not persisting
**Solution**: Check AsyncStorage is properly configured
1. Verify `src/store/authStore.ts` has `partialize` configured
2. Check AsyncStorage permissions in `android/app/AndroidManifest.xml`

### Issue: TypeScript errors
**Solution**: Make sure dependencies are installed
```bash
npm install
npm run ios  # This compiles TypeScript
```

---

## 🎯 Next Steps After Setup

1. ✅ Test auth flow with real data
2. ✅ Update API endpoints
3. ✅ Add product listing feature
4. ✅ Implement shopping cart
5. ✅ Add checkout flow
6. ✅ Deploy to TestFlight/Play Store

---

## 📞 Quick Help

| Problem | Solution |
|---------|----------|
| Can't login | Check API endpoint in authStore.ts |
| Data not saving | Verify AsyncStorage installed |
| App crashes | Check console for error messages |
| Slow startup | Normal - AsyncStorage hydration takes time |
| Styles look wrong | Check you're importing theme from src/theme/ |

---

## 🎉 You're Ready!

Your Sports FitX app with Zustand + AsyncStorage is ready to go!

```bash
# Start developing
npm run ios

# or Android
npm run android
```

Happy coding! 🚀

---

**Questions?** Check:
- `ZUSTAND_MIGRATION.md` - Detailed migration guide
- `PROJECT_STRUCTURE.md` - Project architecture
- `IMPLEMENTATION_GUIDE.md` - Code examples
