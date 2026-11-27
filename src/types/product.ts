// ============================================================
// PRODUCT TYPE DEFINITIONS
// Vastra Vilas - Indian Ethnic Wear
// ============================================================

export type Category =
  | 'piliya-saree'
  | 'haryanvi-lugadi'
  | 'lehenga'
  | 'rajasthani-saree';

export type Occasion =
  | 'wedding'
  | 'festival'
  | 'casual'
  | 'party'
  | 'ceremony'
  | 'daily-wear'
  | 'puja';

export type Fabric =
  | 'Cotton'
  | 'Silk'
  | 'Georgette'
  | 'Chiffon'
  | 'Net'
  | 'Banarasi Silk'
  | 'Chanderi'
  | 'Kota Doria'
  | 'Crepe'
  | 'Linen'
  | 'Velvet'
  | 'Art Silk'
  | 'Pure Cotton'
  | 'Blended';

export interface ProductVariation {
  id: string;
  label: string;           // e.g. "Red with Gold Border"
  color?: string;          // hex or colour name
  colorName?: string;      // display name
  fabric?: Fabric;
  size?: string;           // e.g. "Free Size", "S", "M", "L", "XL"
  images?: string[];       // override product images for this variation
  priceModifier?: number;  // +/- added to base price
  stock: number;           // 0 = out of stock
  sku?: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  shortDescription: string;
  description: string;

  // Pricing
  price: number;           // selling price in INR
  originalPrice?: number;  // MRP / original price (for showing discount)

  // Media
  images: string[];        // paths relative to /public
  thumbnail: string;       // primary thumbnail image

  // Classification
  fabric: Fabric;
  colors: string[];        // display names
  occasions: Occasion[];
  sizes?: string[];        // if size-specific product

  // Variations
  variations?: ProductVariation[];

  // Status
  stock: number;
  sku: string;
  isFeatured: boolean;
  isBestseller: boolean;
  isNew?: boolean;
  popularityScore: number; // 0–100

  // Details
  specifications?: ProductSpecification[];
  careInstructions?: string[];
  blouseIncluded?: boolean;      // for sarees
  dupattaIncluded?: boolean;     // for lehengas

  // SEO
  metaTitle?: string;
  metaDescription?: string;

  // Timestamps (ISO string)
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  variationId?: string;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  selectedFabric?: string;
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
}
