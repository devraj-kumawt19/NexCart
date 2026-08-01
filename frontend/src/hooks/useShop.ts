import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string[];
  category: string;
  subCategory: string;
  sizes: string[];
  date: number;
  bestseller: boolean;
}

// Strict cart type mapping product ID to size to quantity
export type CartItems = Record<string, Record<string, number>>;

export interface ShopContextType {
  products: Product[];
  currency: string;
  delivery_fee: number;
  search: string;
  setSearch: (search: string) => void;
  showSearch: boolean;
  setShowSearch: (show: boolean) => void;
  cartItems: CartItems;
  addToCart: (itemId: string, size: string) => Promise<void>;
  setCartItems: (items: CartItems) => void;
  getCartCount: () => number;
  updateQuantity: (itemId: string, size: string, quantity: number) => Promise<void>;
  getCartAmount: () => number;
  navigate: (path: string) => void;
  backendUrl: string;
  token: string;
  setToken: (token: string) => void;
}

export function useShop(): ShopContextType {
  const context = useContext(ShopContext);
  
  if (!context) {
    throw new Error('useShop must be used within a ShopContextProvider');
  }
  
  return context as ShopContextType;
}
