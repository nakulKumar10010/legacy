// ============================================================
// WISHLIST UTILITY
// Vastra Vilas - Indian Ethnic Wear
// Manages wishlist state using LocalStorage
// ============================================================

import type { WishlistItem } from '../types/product';

const WISHLIST_KEY = 'vastravilas_wishlist';

export function getWishlist(): WishlistItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(WISHLIST_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveWishlist(items: WishlistItem[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent('wishlist-updated', { detail: { items } }));
}

export function addToWishlist(productId: string): WishlistItem[] {
  const wishlist = getWishlist();
  if (!wishlist.find(i => i.productId === productId)) {
    wishlist.push({ productId, addedAt: new Date().toISOString() });
    saveWishlist(wishlist);
  }
  return wishlist;
}

export function removeFromWishlist(productId: string): WishlistItem[] {
  const wishlist = getWishlist().filter(i => i.productId !== productId);
  saveWishlist(wishlist);
  return wishlist;
}

export function isInWishlist(productId: string): boolean {
  return getWishlist().some(i => i.productId === productId);
}

export function toggleWishlist(productId: string): boolean {
  if (isInWishlist(productId)) {
    removeFromWishlist(productId);
    return false;
  } else {
    addToWishlist(productId);
    return true;
  }
}

export function getWishlistCount(): number {
  return getWishlist().length;
}
