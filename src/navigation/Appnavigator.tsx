// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabNavigator from './BottomTabNavigator';

import { View, Text } from 'react-native';
import { RootStackParamList } from '../utils/types';
import ProductsDetail from '../screens/DetailsScreen/ProductsDetail';

const Stack = createNativeStackNavigator<RootStackParamList>();

const DetailsScreen: React.FC<{ route: { params: { itemId: number } } }> = ({ route }) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Details Screen: {route.params.itemId}</Text>
    </View>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        <Stack.Screen name="Main" component={BottomTabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="ProductsDetail" component={ProductsDetail} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
