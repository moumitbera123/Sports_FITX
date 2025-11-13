# 🏗️ Sports FitX - Architecture & Flow Diagrams

## 📱 App Navigation Flow

```
┌─────────────────────────────────────────────────────┐
│              SPORTS FITX APP FLOW                   │
└─────────────────────────────────────────────────────┘

                        START
                          │
                          ▼
                  ┌───────────────┐
                  │ Splash Screen │ (2 seconds)
                  │  - Branding   │
                  │  - Loading    │
                  └───────┬───────┘
                          │
                    ┌─────▼──────┐
                    │ Is logged  │
                    │    in?     │
                    └──┬──────┬──┘
                   YES │      │ NO
        ┌──────────────┘      └──────────────┐
        ▼                                     ▼
   ┌─────────────┐              ┌──────────────────────┐
   │ App Stack   │              │ Phone Signup Screen  │
   │             │              │                      │
   │ - Home      │              │ - Input phone        │
   │ - Products  │              │ - Validate           │
   │ - Profile   │              │ - Error handling     │
   │ - Details   │              └──────────┬───────────┘
   └─────────────┘                         │
        │                                   ▼
        │                    ┌──────────────────────┐
        │                    │ OTP Verification     │
        │                    │                      │
        │                    │ - 6 digit input      │
        │                    │ - Auto-focus         │
        │                    │ - Resend (30 sec)    │
        │                    │ - Error handling     │
        │                    └──────────┬───────────┘
        │                               │
        │                    ┌──────────▼──────────┐
        │                    │ Verify OTP Success  │
        │                    │ Create User Session │
        └────────────────────┤ Update Auth State   │
                             └─────────────────────┘
```

## 🔐 Authentication Context Flow

```
┌──────────────────────────────────────────────────┐
│          AUTH CONTEXT (Global State)             │
└──────────────────────────────────────────────────┘

User Actions                Auth Context
     │                           │
     ├─► signupWithPhone() ─────►│
     │   (phoneNumber)           │ ┌─────────────┐
     │                           ├─► API Call   │
     │                           │ └─────────────┘
     │   Returns: sessionId      │
     │◄──────────────────────────┤
     │                           │
     ├─► verifyOTP() ───────────►│
     │   (sessionId, otp)        │ ┌─────────────┐
     │                           ├─► API Call   │
     │                           │ └─────────────┘
     │   Updates: user, isSignedIn │
     │◄──────────────────────────┤
     │                           │
     ├─► logout() ──────────────►│
     │                           │ ┌─────────────┐
     │                           ├─► Clear user │
     │                           │ └─────────────┘
     │◄──────────────────────────┤

State Available:
- user: User | null
- isLoading: boolean
- isSignedIn: boolean
```

## 🎨 Component Hierarchy

```
┌─────────────────────────────────────────┐
│         App.tsx                         │
├─────────────────────────────────────────┤
│  SafeAreaProvider                       │
│  └─ AuthProvider                        │
│     └─ AppNavigator                     │
│        ├─ AuthStack                     │
│        │  ├─ SplashScreen               │
│        │  ├─ OTPSignupScreen            │
│        │  │  └─ TextInput               │
│        │  │  └─ Button                  │
│        │  │  └─ ScreenHeader            │
│        │  │  └─ Loading                 │
│        │  └─ OTPVerificationScreen      │
│        │     └─ OTPInput                │
│        │     └─ Button                  │
│        │     └─ ScreenHeader            │
│        │     └─ Loading                 │
│        │                                │
│        └─ AppStack                      │
│           └─ BottomTabNavigator         │
│              ├─ HomeTab                 │
│              │  └─ Home Screen          │
│              ├─ ProductsTab             │
│              │  └─ Products Screen      │
│              └─ ProfileTab              │
│                 └─ Profile Screen       │
│                    └─ Button (Logout)   │
└─────────────────────────────────────────┘
```

## 📁 Folder Structure Tree

```
Sports_Fitx/
│
├── App.tsx ◄──── Main entry point with providers
│
├── Documentation
│   ├── QUICK_START.md
│   ├── PROJECT_STRUCTURE.md
│   ├── IMPLEMENTATION_GUIDE.md
│   ├── SUMMARY.md
│   └── ARCHITECTURE.md (this file)
│
└── src/
    │
    ├── components/
    │   ├── Common/
    │   │   ├── TextInput.tsx ◄──── Form input
    │   │   ├── Button.tsx ◄──────── Action button
    │   │   ├── OTPInput.tsx ◄────── OTP entry
    │   │   ├── Loading.tsx ◄─────── Loading overlay
    │   │   ├── ScreenHeader.tsx ◄── Header
    │   │   └── index.ts
    │   │
    │   └── Auth/
    │       └── (Auth-specific components)
    │
    ├── screens/
    │   ├── Auth/
    │   │   ├── SplashScreen.tsx ◄─── Splash
    │   │   ├── OTPSignupScreen.tsx ◄─ Phone signup
    │   │   ├── OTPVerificationScreen.tsx ◄─ OTP verify
    │   │   └── index.ts
    │   │
    │   ├── App/
    │   │   └── (App screens for future)
    │   │
    │   ├── Home.tsx ◄──────────────── Home tab
    │   ├── Products.tsx ◄───────────── Products tab
    │   ├── Profile.tsx ◄────────────── Profile tab
    │   └── DetailsScreen/
    │       └── ProductsDetail.tsx
    │
    ├── navigation/
    │   ├── Appnavigator.tsx ◄──── Main navigator
    │   └── BottomTabNavigator.tsx ◄─ Tab navigator
    │
    ├── context/
    │   ├── AuthContext.tsx ◄──── Auth state
    │   └── index.ts
    │
    ├── constants/
    │   ├── app.ts ◄──────── App constants
    │   ├── navigation.ts ◄── Navigation types
    │   ├── strings.ts ◄──── Localized strings
    │   └── index.ts
    │
    ├── theme/
    │   ├── colors.ts ◄────── Color palette
    │   ├── spacing.ts ◄───── Spacing system
    │   ├── typography.ts ◄── Typography scale
    │   └── index.ts
    │
    ├── utils/
    │   ├── validation/
    │   │   ├── phoneValidation.ts
    │   │   └── index.ts
    │   │
    │   ├── api/
    │   │   └── (API services for future)
    │   │
    │   └── types.ts
    │
    ├── hooks/
    │   └── (Custom hooks for future)
    │
    └── assets/
        └── (Images, fonts, etc.)
```

## 🔄 State Management Flow

```
App Component
    │
    ├─► AuthProvider (Context)
    │   │
    │   ├─► user: User | null
    │   │   ├─ phoneNumber: string
    │   │   ├─ userId: string (optional)
    │   │   └─ name: string (optional)
    │   │
    │   ├─► isLoading: boolean
    │   │   └─ Used during API calls
    │   │
    │   ├─► isSignedIn: boolean
    │   │   └─ user !== null
    │   │
    │   └─► Methods:
    │       ├─ signupWithPhone(phone): Promise<{sessionId}>
    │       ├─ verifyOTP(sessionId, otp): Promise<void>
    │       ├─ logout(): Promise<void>
    │       ├─ setUser(user): void
    │       └─ setIsLoading(bool): void
    │
    ├─► useAuth() Hook
    │   └─ Any component can access auth state
    │
    └─► Navigation Decision
        ├─ if isSignedIn → AppStack
        └─ if !isSignedIn → AuthStack
```

## 🎨 Design System Hierarchy

```
Theme System
├── Colors
│   ├── Primary Colors
│   │   ├─ primary: #FF6B35
│   │   ├─ primaryDark: #E54B2B
│   │   └─ primaryLight: #FFE5D9
│   │
│   ├── Secondary Colors
│   │   ├─ secondary: #004E89
│   │   └─ secondaryLight: #0A7EA4
│   │
│   ├── Semantic Colors
│   │   ├─ success: #10B981
│   │   ├─ error: #EF4444
│   │   ├─ warning: #F59E0B
│   │   └─ info: #3B82F6
│   │
│   └── Neutral Colors
│       ├─ white: #FFFFFF
│       ├─ black: #000000
│       └─ gray: {50-900}
│
├── Spacing
│   ├─ xs: 4
│   ├─ sm: 8
│   ├─ md: 12
│   ├─ lg: 16
│   ├─ xl: 20
│   ├─ xxl: 24
│   └─ xxxl: 32
│
└── Typography
    ├── Font Sizes
    │   ├─ h1: 32
    │   ├─ h2: 28
    │   ├─ h3: 24
    │   ├─ body: 14
    │   └─ caption: 12
    │
    ├── Font Weights
    │   ├─ regular: 400
    │   ├─ medium: 500
    │   ├─ semibold: 600
    │   └─ bold: 700
    │
    └── Line Heights
        ├─ tight: 1.2
        ├─ normal: 1.5
        └─ relaxed: 1.75
```

## 🔐 Authentication Flow Sequence

```
User                Screen              API              AuthContext
 │                    │                 │                   │
 │─ Enter Phone ─────►│                 │                   │
 │                    │─ Call signup() ─►│                   │
 │                    │                 │─ Store sessionId   │
 │                    │◄────────────────────────────────────┤
 │                    │                 │                   │
 │◄─ Show OTP Screen ─│                 │                   │
 │                    │                 │                   │
 │─ Enter OTP ───────►│                 │                   │
 │                    │─ Call verify() ──►│                 │
 │                    │                 │─ Validate OTP     │
 │                    │                 │─ Create User      │
 │                    │◄────────────────────────────────────┤
 │                    │                 │  (user set)        │
 │◄─ Show Main App ───│                 │                   │
 │                    │                 │                   │
 │─ Click Logout ────►│                 │                   │
 │                    │                 │─ Clear session    │
 │                    │                 │                   │
 │◄─ Back to Auth ────│◄────────────────────────────────────┤
```

## 📊 Component Dependencies

```
TextInput
  └─► Used in: OTPSignupScreen

Button
  ├─► Used in: OTPSignupScreen
  ├─► Used in: OTPVerificationScreen
  └─► Used in: ProfileScreen

OTPInput
  └─► Used in: OTPVerificationScreen

Loading
  ├─► Used in: OTPSignupScreen
  └─► Used in: OTPVerificationScreen

ScreenHeader
  ├─► Used in: OTPSignupScreen
  └─► Used in: OTPVerificationScreen

AuthContext
  ├─► Used in: AppNavigator
  ├─► Used in: OTPSignupScreen
  ├─► Used in: OTPVerificationScreen
  └─► Used in: ProfileScreen
```

## 🎯 Data Flow Example: Phone Signup

```
User Enters Phone Number
          │
          ▼
┌─────────────────────┐
│ Validate Phone      │
├─────────────────────┤
│ - Check not empty   │
│ - Min length: 10    │
│ - Max length: 15    │
│ - Valid format      │
└─────────────────────┘
          │
     ┌────┴────┐
     ▼         ▼
   VALID    INVALID
     │         │
     │         └─► Show Error
     │             Highlight Input
     │
     ▼
┌─────────────────────┐
│ Call API            │
├─────────────────────┤
│ signupWithPhone()   │
│                     │
│ POST /auth/signup   │
│ { phoneNumber }     │
└─────────────────────┘
     │
     ├─► Show Loading
     │
     ▼
┌─────────────────────┐
│ API Response        │
├─────────────────────┤
│ { sessionId: "..." }│
└─────────────────────┘
     │
     ▼
┌─────────────────────┐
│ Navigate to OTP     │
├─────────────────────┤
│ Pass phoneNumber    │
│ Pass sessionId      │
└─────────────────────┘
```

---

## 🚀 Ready to Build!

This professional architecture supports:
- ✅ Scalable growth
- ✅ Easy maintenance
- ✅ Clean code
- ✅ Type safety
- ✅ Reusable patterns

Happy coding! 🎉
