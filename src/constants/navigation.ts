export const NAVIGATION = {
  // Auth Stack
  SPLASH: 'Splash',
  PHONE_SIGNUP: 'PhoneSignup',
  OTP_VERIFICATION: 'OTPVerification',

  // App Stack
  MAIN: 'Main',
  HOME: 'Home',
  PRODUCTS: 'Products',
  PROFILE: 'Profile',
  PRODUCTS_DETAIL: 'ProductsDetail',
};

export type RootStackParamList = {
  // Auth Stack
  Splash: undefined;
  PhoneSignup: undefined;
  OTPVerification: {
    phoneNumber: string;
    sessionId: string;
  };

  // App Stack
  Main: undefined;
  ProductsDetail: {
    productId: number;
    categoryName?: string;
    isCategory?: boolean;
  };
};

export type BottomTabParamList = {
  Home: undefined;
  Products: { selectedCategory?: string } | undefined;
  Profile: undefined;
};
