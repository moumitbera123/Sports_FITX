import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ProductStore {
  // State
  products: Product[];
  cart: CartItem[];
  favorites: string[];
  isLoading: boolean;

  // Product Methods
  fetchProducts: () => Promise<void>;

  // Cart Methods
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;

  // Favorites Methods
  addToFavorites: (productId: string) => void;
  removeFromFavorites: (productId: string) => void;
  isFavorited: (productId: string) => boolean;

  // State Management
  setIsLoading: (loading: boolean) => void;
}

const useProductStore = create<ProductStore>()(
  persist(
    (set, get): ProductStore => ({
      // Initial State
      products: [],
      cart: [],
      favorites: [],
      isLoading: false,

      // State Setters
      setIsLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      // Product Methods
      fetchProducts: async () => {
        try {
          set({ isLoading: true });

          // Mock products - Replace with your API call
          const mockProducts: Product[] = [
            {
              id: '1',
              name: 'Running Shoes',
              price: 120,
              description: 'Comfortable running shoes',
            },
            {
              id: '2',
              name: 'Sports T-Shirt',
              price: 30,
              description: 'Breathable sports t-shirt',
            },
            {
              id: '3',
              name: 'Gym Bag',
              price: 60,
              description: 'Durable gym bag',
            },
            {
              id: '4',
              name: 'Water Bottle',
              price: 25,
              description: 'Insulated water bottle',
            },
          ];

          await new Promise(resolve => setTimeout(resolve, 1000));
          set({ products: mockProducts });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      // Cart Methods
      addToCart: (product: Product, quantity = 1) => {
        const { cart } = get() as any;
        const existingItem = cart.find((item: any) => item.id === product.id);

        if (existingItem) {
          set({
            cart: cart.map((item: any) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({
            cart: [...cart, { ...product, quantity }],
          });
        }
      },

      removeFromCart: (productId: string) => {
        set({
          cart: (get() as any).cart.filter((item: any) => item.id !== productId),
        });
      },

      updateCartQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }

        set({
          cart: (get() as any).cart.map((item: any) =>
            item.id === productId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => {
        set({ cart: [] });
      },

      getCartTotal: () => {
        return (get() as any).cart.reduce((total: any, item: any) => total + item.price * item.quantity, 0);
      },

      getCartItemCount: () => {
        return (get() as any).cart.reduce((count: any, item: any) => count + item.quantity, 0);
      },

      // Favorites Methods
      addToFavorites: (productId: string) => {
        const { favorites } = get() as any;
        if (!favorites.includes(productId)) {
          set({ favorites: [...favorites, productId] });
        }
      },

      removeFromFavorites: (productId: string) => {
        set({
          favorites: (get() as any).favorites.filter((id: any) => id !== productId),
        });
      },

      isFavorited: (productId: string) => {
        return (get() as any).favorites.includes(productId);
      },
    }),
    {
      name: 'product-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state: ProductStore) => ({
        cart: state.cart,
        favorites: state.favorites,
      }),
    }
  )
);

export default useProductStore;
