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
