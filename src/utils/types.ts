// Backward compatibility - use constants/navigation.ts instead
export type RootStackParamList = {
  Main: undefined;
  ProductsDetail: { productId: number } | undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  Products: undefined;
  Profile: undefined;
};
