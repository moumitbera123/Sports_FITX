// src/screens/Home.tsx
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabParamList, RootStackParamList } from '../utils/types';


type BottomTabProps = BottomTabScreenProps<BottomTabParamList, 'Home'>;

const Home: React.FC<BottomTabProps> = ({ navigation }) => {
  const rootNavigation = navigation.getParent<
    NativeStackNavigationProp<RootStackParamList>
  >();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Button
        title="Go to Products Detail"
        onPress={() =>
          rootNavigation?.navigate('ProductsDetail', { productId: 101 })
        }
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});
