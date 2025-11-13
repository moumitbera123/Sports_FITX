# Quick Start Guide - Sports FitX

## ✅ What's Been Created

### 1. **Professional Folder Structure**
- Organized by feature (auth, screens, components)
- Separated concerns (components, utilities, constants, context)
- Easy to scale and maintain

### 2. **Authentication Flow**
```
Splash (2s) → Phone Signup → OTP Verification → Main App
```

### 3. **Reusable Components**
- `TextInput` - Custom input with validation
- `Button` - Multiple variants & sizes
- `OTPInput` - Smart 6-digit OTP input
- `Loading` - Full-screen loading overlay
- `ScreenHeader` - Consistent headers

### 4. **Theme System**
- Centralized colors, spacing, typography
- Easy to maintain and update design

### 5. **Authentication Context**
- Global auth state management
- Phone signup & OTP verification
- User data persistence ready

## 🚀 Next Steps

### 1. **Install Dependencies** (if not done)
```bash
npm install
# Install iOS pods
cd ios && pod install && cd ..
```

### 2. **Run the App**
```bash
# iOS
npm run ios

# Android
npm run android
```

### 3. **Test Authentication Flow**
1. See splash screen (2 seconds)
2. Enter phone number (e.g., +1 (555) 123-4567)
3. Get OTP screen
4. Enter 6-digit OTP (any 6 digits for testing)
5. Access main app

### 4. **Customize for Your Needs**

#### Update App Branding
**File**: `src/constants/strings.ts`
```typescript
appTitle: 'Your App Name',
appSubtitle: 'Your Tagline',
```

#### Change Colors
**File**: `src/theme/colors.ts`
```typescript
primary: '#YOUR_COLOR',
secondary: '#YOUR_COLOR',
```

#### Update API Endpoints
**File**: `src/context/AuthContext.tsx`
```typescript
// Replace mock API calls with real endpoints
const signupWithPhone = async (phoneNumber: string) => {
  // Call your actual API
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: 'POST',
    body: JSON.stringify({ phoneNumber }),
  });
};
```

## 📂 File Locations Quick Reference

| Task | File |
|------|------|
| Add new screen | `src/screens/` |
| Add new component | `src/components/Common/` |
| Change colors | `src/theme/colors.ts` |
| Add strings | `src/constants/strings.ts` |
| Add validation | `src/utils/validation/` |
| Modify auth | `src/context/AuthContext.tsx` |
| Setup navigation | `src/navigation/Appnavigator.tsx` |

## 🎨 Styling Examples

### Using Theme in Components
```typescript
import { colors, spacing, typography } from '../theme';

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    backgroundColor: colors.white,
  },
  text: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
});
```

## 🔧 Useful Hooks

### useAuth Hook
```typescript
const { user, isSignedIn, signupWithPhone, verifyOTP, logout } = useAuth();
```

## ✨ Common Tasks

### 1. Add a New Tab Screen
```typescript
// 1. Create screen in src/screens/
// 2. Add to BottomTabNavigator.tsx
<Tab.Screen name="NewTab" component={NewTabScreen} />
```

### 2. Add a New Modal Screen
```typescript
// 1. Add to RootStackParamList in constants/navigation.ts
// 2. Add to AppStack in Appnavigator.tsx
<Stack.Screen name="ModalName" component={ModalComponent} />
```

### 3. Add Form Validation
```typescript
// 1. Create validator in src/utils/validation/
// 2. Use in screen component
const validation = validateEmail(email);
if (!validation.valid) {
  setError(validation.error);
}
```

## 🐛 Troubleshooting

### Issue: App stuck on splash screen
**Solution**: Check navigation setup in `src/navigation/Appnavigator.tsx`

### Issue: Components not appearing
**Solution**: Ensure components are exported in `index.ts` files

### Issue: Styles not applying
**Solution**: Make sure you're importing colors/spacing from `src/theme/`

### Issue: TypeScript errors with navigation
**Solution**: Check that route names match exactly in constants/navigation.ts

## 📚 Documentation Files

- `PROJECT_STRUCTURE.md` - Detailed structure and features
- `QUICK_START.md` - This file
- Screen examples in `src/screens/`
- Component examples in `src/components/`

## 🎯 Your Custom Implementation Checklist

- [ ] Update app name and branding
- [ ] Connect real API endpoints
- [ ] Customize color scheme
- [ ] Add app icons and splash image
- [ ] Add more screens as needed
- [ ] Set up error handling
- [ ] Add analytics
- [ ] Test on real devices
- [ ] Create app store listings
- [ ] Deploy to production

## 💡 Tips

1. **Keep components pure** - Avoid side effects in render
2. **Use constants** - Don't hardcode strings or numbers
3. **Type everything** - Use TypeScript for safety
4. **Reuse components** - Create common components first
5. **Test navigation** - Deep link testing is important
6. **Handle errors** - Always show user-friendly error messages
7. **Optimize lists** - Use FlatList with proper keys
8. **Handle keyboard** - Use KeyboardAvoidingView for forms

## 🚀 Ready to Go!

Your professional sports shop app is ready for customization. Start by:

1. ✅ Installing dependencies
2. ✅ Running the app
3. ✅ Updating API endpoints
4. ✅ Customizing branding
5. ✅ Adding more features

**Happy coding! 🎉**

For more details, see `PROJECT_STRUCTURE.md`
