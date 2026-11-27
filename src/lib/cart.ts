// ============================================================
// CART UTILITY
// Vastra Vilas - Indian Ethnic Wear
// Manages cart state using LocalStorage
// ============================================================

import type { CartItem } from '../types/product';

const CART_KEY = 'vastravilas_cart';

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent('cart-updated', { detail: { items } }));
}

export function addToCart(item: CartItem): CartItem[] {
  const cart = getCart();
  const existingIndex = cart.findIndex(
    i =>
      i.productId === item.productId &&
      i.variationId === item.variationId &&
      i.selectedColor === item.selectedColor &&
      i.selectedSize === item.selectedSize
  );

  if (existingIndex >= 0) {
    cart[existingIndex].quantity += item.quantity;
  } else {
    cart.push({ ...item });
  }

  saveCart(cart);
  return cart;
}

export function removeFromCart(productId: string, variationId?: string): CartItem[] {
  const cart = getCart().filter(
    i => !(i.productId === productId && i.variationId === variationId)
  );
  saveCart(cart);
  return cart;
}

export function updateCartQuantity(
  productId: string,
  quantity: number,
  variationId?: string
): CartItem[] {
  const cart = getCart();
  const index = cart.findIndex(
    i => i.productId === productId && i.variationId === variationId
  );
  if (index >= 0) {
    if (quantity <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].quantity = quantity;
    }
  }
  saveCart(cart);
  return cart;
}

export function clearCart(): void {
  saveCart([]);
}

export function getCartCount(): number {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartTotal(prices: Record<string, number>): number {
  return getCart().reduce((sum, item) => {
    const price = prices[item.productId] ?? 0;
    return sum + price * item.quantity;
  }, 0);
}
