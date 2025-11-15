// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../constants/navigation';
import BottomTabNavigator from './BottomTabNavigator';
import { useAuthStore } from '../store';

// Auth Screens
import { SplashScreen, OTPSignupScreen, OTPVerificationScreen } from '../screens/Auth';
import ProductsDetail from '../screens/DetailsScreen/ProductsDetail';

// Profile Screens
import MyOrders from '../screens/Profile/MyOrders';
import Wishlist from '../screens/Profile/Wishlist';
import Promotions from '../screens/Profile/Promotions';
import Addresses from '../screens/Profile/Addresses';
import Payment from '../screens/Profile/Payment';
import Settings from '../screens/Profile/Settings';
import Support from '../screens/Profile/Support';
import About from '../screens/Profile/About';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="PhoneSignup" component={OTPSignupScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
    </Stack.Navigator>
  );
};

const AppStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Main" component={BottomTabNavigator} />
      <Stack.Screen name="ProductsDetail" component={ProductsDetail} />
      
      {/* Profile Screens */}
      <Stack.Screen name="MyOrders" component={MyOrders} />
      <Stack.Screen name="Wishlist" component={Wishlist} />
      <Stack.Screen name="Promotions" component={Promotions} />
      <Stack.Screen name="Addresses" component={Addresses} />
      <Stack.Screen name="Payment" component={Payment} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="Support" component={Support} />
      <Stack.Screen name="About" component={About} />
    </Stack.Navigator>
  );
};

const AppNavigator = () => {
  const isSignedIn = useAuthStore((state: any) => state.isSignedIn());

  return (
    <NavigationContainer>
      {isSignedIn ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default AppNavigator;
