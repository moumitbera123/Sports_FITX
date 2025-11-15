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
  
  // Profile Screens
  MY_ORDERS: 'MyOrders',
  WISHLIST: 'Wishlist',
  PROMOTIONS: 'Promotions',
  ADDRESSES: 'Addresses',
  PAYMENT: 'Payment',
  SETTINGS: 'Settings',
  SUPPORT: 'Support',
  ABOUT: 'About',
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
  
  // Profile Screens
  MyOrders: undefined;
  Wishlist: undefined;
  Promotions: undefined;
  Addresses: undefined;
  Payment: undefined;
  Settings: undefined;
  Support: undefined;
  About: undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  Products: { selectedCategory?: string } | undefined;
  Profile: undefined;
};
