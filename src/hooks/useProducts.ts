import { useProductStore as useRawProductStore } from '../store';

/**
 * Hook to access product state and methods
 * Usage: const { products, cart, favorites, addToCart, removeFromCart } = useProducts();
 */
export const useProducts = () => {
  const {
    products,
    cart,
    favorites,
    isLoading,
    fetchProducts,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartItemCount,
    addToFavorites,
    removeFromFavorites,
    isFavorited,
    setIsLoading,
  } = useRawProductStore();

  return {
    products,
    cart,
    favorites,
    isLoading,
    fetchProducts,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartItemCount,
    addToFavorites,
    removeFromFavorites,
    isFavorited,
    setIsLoading,
  };
};
