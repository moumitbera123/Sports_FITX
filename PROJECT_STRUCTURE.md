# Sports FitX - Professional Project Structure

A React Native sports e-commerce application with professional folder structure, authentication flow, and reusable components.

## 📁 Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── Common/             # Common components used across the app
│   │   ├── TextInput.tsx   # Custom text input with validation
│   │   ├── Button.tsx      # Versatile button component
│   │   ├── OTPInput.tsx    # OTP input component
│   │   ├── Loading.tsx     # Loading indicator
│   │   ├── ScreenHeader.tsx # Screen header component
│   │   └── index.ts        # Component exports
│   └── Auth/               # Auth-specific components
│
├── screens/                # Screen components
│   ├── Auth/              # Authentication screens
│   │   ├── SplashScreen.tsx
│   │   ├── OTPSignupScreen.tsx
│   │   ├── OTPVerificationScreen.tsx
│   │   └── index.ts
│   ├── App/               # App screens (future)
│   ├── DetailsScreen/     # Product details
│   ├── Home.tsx
│   ├── Products.tsx
│   └── Profile.tsx
│
├── navigation/            # Navigation configuration
│   ├── Appnavigator.tsx  # Main navigator with auth/app stacks
│   └── BottomTabNavigator.tsx
│
├── context/              # Context & state management
│   ├── AuthContext.tsx   # Auth context with hooks
│   └── index.ts
│
├── hooks/                # Custom React hooks
│   └── (future)
│
├── constants/            # App constants
│   ├── app.ts           # App-related constants
│   ├── navigation.ts    # Navigation types & constants
│   ├── strings.ts       # Localized strings
│   └── index.ts
│
├── utils/               # Utility functions
│   ├── validation/
│   │   ├── phoneValidation.ts
│   │   └── index.ts
│   ├── api/            # API services (future)
│   └── types.ts        # Type definitions (backward compatibility)
│
├── theme/              # Design tokens
│   ├── colors.ts
│   ├── spacing.ts
│   ├── typography.ts
│   └── index.ts
│
└── assets/             # Images, fonts, etc.
```

## 🔐 Authentication Flow

```
Splash Screen (2 seconds)
    ↓
Phone Number Signup Screen
    ↓
OTP Verification Screen
    ↓
Main App (Home, Products, Profile)
```

## 🎯 Key Features

### 1. **Authentication Context**
- Global state management for user authentication
- Phone signup with validation
- OTP verification with resend functionality
- Logout capability

### 2. **Reusable Components**
- **TextInput**: Custom input with error handling
- **Button**: Multiple variants (primary, secondary, outlined)
- **OTPInput**: 6-digit OTP input with auto-focus
- **Loading**: Overlay loading indicator
- **ScreenHeader**: Consistent screen headers

### 3. **Theme System**
- Centralized color palette
- Spacing system
- Typography definitions
- Consistent design language

### 4. **Validation**
- Phone number validation
- OTP validation
- Extensible validation utilities

### 5. **Navigation**
- Auth Stack (before login)
- App Stack (after login)
- Conditional navigation based on auth state

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- React Native CLI
- iOS: Xcode (macOS)
- Android: Android Studio

### Installation

```bash
# Install dependencies
npm install
# or
yarn install

# Install pods (iOS)
cd ios && pod install && cd ..
```

### Running the App

```bash
# iOS
npm run ios
# or
yarn ios

# Android
npm run android
# or
yarn android
```

## 📱 Screens Overview

### Splash Screen
- 2-second loading animation
- App branding
- Navigation to signup

### Phone Signup Screen
- Phone number input with validation
- Real-time error feedback
- Next button to proceed

### OTP Verification Screen
- 6-digit OTP input
- Auto-focus between inputs
- Resend OTP with countdown
- Phone number display

### Home Screen
- Welcome screen
- Navigation to product details

### Products Screen
- List of available products
- Product cards with pricing

### Profile Screen
- User information display
- Quick action buttons
- Logout functionality

## 🎨 Theme System

### Colors
```typescript
colors.primary       // #FF6B35 (Orange)
colors.secondary     // #004E89 (Blue)
colors.success       // #10B981
colors.error         // #EF4444
colors.gray[50-900]  // Gray scale
```

### Spacing
```typescript
spacing.xs   // 4
spacing.sm   // 8
spacing.md   // 12
spacing.lg   // 16
spacing.xl   // 20
spacing.xxl  // 24
spacing.xxxl // 32
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file:
```
API_BASE_URL=https://api.example.com
OTP_TIMEOUT=30
```

### App Constants
Edit `src/constants/app.ts`:
```typescript
export const OTP_LENGTH = 6;
export const OTP_RESEND_TIMEOUT = 30;
export const PHONE_MIN_LENGTH = 10;
```

## 📚 Using the Components

### TextInput Example
```typescript
<TextInput
  label="Phone Number"
  placeholder="+1 (555) 123-4567"
  keyboardType="phone-pad"
  value={phoneNumber}
  onChangeText={setPhoneNumber}
  error={error}
/>
```

### Button Example
```typescript
<Button
  label="Next"
  variant="primary"
  size="medium"
  onPress={handleNext}
  loading={isLoading}
  disabled={!phoneNumber}
  fullWidth
/>
```

### OTPInput Example
```typescript
<OTPInput
  length={6}
  onChangeText={setOtp}
  onComplete={handleVerify}
/>
```

## 🔐 Using Authentication

```typescript
import { useAuth } from './src/context';

function MyComponent() {
  const { user, isSignedIn, signupWithPhone, verifyOTP, logout } = useAuth();

  const handleSignup = async (phone) => {
    const { sessionId } = await signupWithPhone(phone);
    // Navigate to OTP screen
  };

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

## 🧪 Testing

```bash
npm test
# or
yarn test
```

## 📦 Building for Production

### iOS
```bash
cd ios
xcodebuild -workspace Sports_Fitx.xcworkspace -scheme Sports_Fitx -configuration Release
```

### Android
```bash
cd android
./gradlew assembleRelease
```

## 🔄 API Integration

Replace mock API calls in:
- `src/context/AuthContext.tsx` - `signupWithPhone`, `verifyOTP`
- `src/utils/api/` - Create API client services

## 📝 Best Practices

1. **Component Organization**: Keep components small and focused
2. **Type Safety**: Always define proper TypeScript types
3. **Error Handling**: Use try-catch blocks and show user-friendly errors
4. **Navigation**: Use typed navigation for consistency
5. **Styling**: Use theme values instead of hardcoded colors
6. **Validation**: Validate all user inputs

## 🚧 Future Enhancements

- [ ] Push notifications
- [ ] Offline support
- [ ] Analytics integration
- [ ] Payment integration
- [ ] Order management
- [ ] Wishlist functionality
- [ ] Search and filters
- [ ] Reviews and ratings
- [ ] Multi-language support
- [ ] Dark mode support

## 📄 License

MIT

## 👨‍💻 Author

Sports FitX Team

---

**Happy Coding! 🎉**
