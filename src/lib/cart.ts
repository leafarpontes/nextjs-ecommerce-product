import { CartItem } from '@/types';

// Simple in-memory cart storage (in production, use database)
// Using globalThis to persist across requests in development
if (!globalThis.cart) {
  globalThis.cart = [];
}

const getCartStorage = (): CartItem[] => globalThis.cart;
const setCartStorage = (newCart: CartItem[]) => {
  globalThis.cart = newCart;
};

export const getCart = () => getCartStorage();

export const addToCart = (item: CartItem) => {
  const cart = getCartStorage();
  const existingItem = cart.find(cartItem => cartItem.product.id === item.product.id);
  
  if (existingItem) {
    existingItem.quantity += item.quantity;
  } else {
    cart.push(item);
  }
  setCartStorage(cart);
};

export const removeFromCart = (productId: string) => {
  const cart = getCartStorage();
  const newCart = cart.filter(item => item.product.id !== productId);
  setCartStorage(newCart);
};

export const clearCart = () => {
  setCartStorage([]);
};

export const getCartTotal = () => {
  const cart = getCartStorage();
  return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
};