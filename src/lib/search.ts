// ============================================================
// SEARCH UTILITY
// Vastra Vilas - Indian Ethnic Wear
// ============================================================

import type { Product } from '../types/product';
import { products } from '../data/products';

export function searchProducts(query: string): Product[] {
  if (!query.trim()) return products;
  const q = query.toLowerCase().trim();
  return products.filter(
    p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.colors.some(c => c.toLowerCase().includes(q)) ||
      p.fabric.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q)
  );
}

export interface FilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  colors?: string[];
  fabrics?: string[];
  occasions?: string[];
  inStockOnly?: boolean;
  sortBy?: 'price-asc' | 'price-desc' | 'newest' | 'popular' | 'featured';
}

export function filterProducts(opts: FilterOptions): Product[] {
  let result = [...products];

  if (opts.category && opts.category !== 'all') {
    result = result.filter(p => p.category === opts.category);
  }
  if (opts.minPrice !== undefined) {
    result = result.filter(p => p.price >= opts.minPrice!);
  }
  if (opts.maxPrice !== undefined) {
    result = result.filter(p => p.price <= opts.maxPrice!);
  }
  if (opts.colors?.length) {
    result = result.filter(p =>
      opts.colors!.some(c => p.colors.map(x => x.toLowerCase()).includes(c.toLowerCase()))
    );
  }
  if (opts.fabrics?.length) {
    result = result.filter(p =>
      opts.fabrics!.some(f => p.fabric.toLowerCase() === f.toLowerCase())
    );
  }
  if (opts.occasions?.length) {
    result = result.filter(p =>
      opts.occasions!.some(o => p.occasions.includes(o as any))
    );
  }
  if (opts.inStockOnly) {
    result = result.filter(p => p.stock > 0);
  }

  switch (opts.sortBy) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'popular':
      result.sort((a, b) => b.popularityScore - a.popularityScore);
      break;
    case 'featured':
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
      break;
    default:
      result.sort((a, b) => b.popularityScore - a.popularityScore);
  }

  return result;
}
