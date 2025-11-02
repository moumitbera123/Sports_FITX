// src/screens/ProductsDetail.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../utils/types';


type Props = NativeStackScreenProps<RootStackParamList, 'ProductsDetail'>;

const ProductsDetail: React.FC<Props> = ({ route }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Products Detail Screen: {route.params?.productId ?? 'No ID'}
      </Text>
    </View>
  );
};

export default ProductsDetail;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
});
