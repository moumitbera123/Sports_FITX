// src/navigation/types.ts
export type RootStackParamList = {
  Main: undefined; // Bottom tabs
 ProductsDetail: { productId: number } | undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  Products: undefined;
  Profile: undefined;
};
