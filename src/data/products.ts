// ============================================================
// PRODUCT CATALOGUE
// Vastra Vilas - Indian Ethnic Wear
//
// HOW TO ADD A PRODUCT:
// 1. Copy the product template below and fill in all required fields
// 2. Give it a unique `id` and `slug` (lowercase, hyphens only)
// 3. Add product images to /public/images/products/[category]/
// 4. Set `isFeatured: true` to show on homepage
// 5. Set `isBestseller: true` to show in bestsellers section
// 6. Run `npm run build` or refresh dev server
//
// IMAGE NOTES:
// - Place product images in: public/images/products/
// - Recommended size: 800×1000px (portrait orientation)
// - Supported formats: .jpg, .webp, .png
// - Use descriptive filenames: e.g. "piliya-saree-yellow-001.jpg"
// ============================================================

import type { Product } from '../types/product';

// ⚠️ DEMONSTRATION DATA — Replace with actual product information and real photographs

export const products: Product[] = [
  // ═══════════════════════════════════════════════════════
  // RAJASTHANI PILIYA SAREES
  // ═══════════════════════════════════════════════════════
  {
    id: 'ps-001',
    slug: 'rajasthani-piliya-saree-yellow-block-print',
    name: 'Rajasthani Piliya Saree – Yellow Block Print',
    category: 'piliya-saree',
    shortDescription:
      'Classic Rajasthani Piliya Saree with traditional hand-block prints in vibrant yellow. Perfect for Haldi ceremonies and weddings.',
    description: `A beautiful celebration of Rajasthan's rich textile heritage, this Piliya Saree features hand-block prints crafted using natural dyes. The vibrant yellow base with traditional floral motifs makes it an ideal choice for Haldi ceremonies and other auspicious occasions.

The saree is woven in lightweight cotton that is comfortable to wear throughout the day. The coordinated unstitched blouse piece is included.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 1499,
    originalPrice: 1999,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    fabric: 'Pure Cotton',
    colors: ['Yellow', 'Mustard'],
    occasions: ['wedding', 'ceremony', 'festival'],
    sizes: ['Free Size'],
    variations: [
      {
        id: 'ps-001-v1',
        label: 'Yellow with Red Border',
        colorName: 'Yellow',
        color: '#F5C518',
        stock: 10,
        sku: 'PS-001-YR',
      },
      {
        id: 'ps-001-v2',
        label: 'Mustard with Maroon Border',
        colorName: 'Mustard',
        color: '#D4A017',
        stock: 7,
        sku: 'PS-001-MM',
      },
      {
        id: 'ps-001-v3',
        label: 'Deep Yellow with Green Border',
        colorName: 'Deep Yellow',
        color: '#E8B800',
        stock: 5,
        sku: 'PS-001-YG',
      },
    ],
    stock: 22,
    sku: 'PS-001',
    isFeatured: true,
    isBestseller: true,
    isNew: false,
    popularityScore: 92,
    specifications: [
      { label: 'Saree Length', value: '5.5 metres' },
      { label: 'Blouse Piece', value: 'Included (0.8 metres)' },
      { label: 'Fabric', value: 'Pure Cotton' },
      { label: 'Technique', value: 'Hand Block Print' },
      { label: 'Wash Care', value: 'Hand Wash Recommended' },
      { label: 'Origin', value: 'Rajasthan, India' },
    ],
    careInstructions: [
      'Hand wash separately in cold water',
      'Do not wring or tumble dry',
      'Dry in shade to preserve colour',
      'Iron on medium heat with cloth protection',
      'Store separately to avoid colour transfer',
    ],
    blouseIncluded: true,
    metaTitle: 'Rajasthani Piliya Saree – Yellow Block Print | Vastra Vilas',
    metaDescription:
      'Shop Rajasthani Piliya Saree in vibrant yellow with traditional hand-block prints. Perfect for Haldi ceremonies and weddings. Pure cotton, comfortable wear.',
    createdAt: '2024-11-01T00:00:00Z',
    updatedAt: '2024-11-01T00:00:00Z',
  },
  {
    id: 'ps-002',
    slug: 'rajasthani-piliya-saree-saffron-bandhani',
    name: 'Rajasthani Piliya Saree – Saffron Bandhani',
    category: 'piliya-saree',
    shortDescription:
      'Traditional Bandhani Piliya Saree in rich saffron tones with intricate tie-dye patterns.',
    description: `This Bandhani Piliya Saree showcases Rajasthan's renowned tie-and-dye craft. Skilled artisans meticulously tie tiny knots by hand before dyeing, creating intricate dot patterns that are unique to each piece.

The rich saffron tone is traditional for ceremonies and festivals. The georgette fabric drapes beautifully and is easy to manage throughout the day.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 1799,
    originalPrice: 2499,
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80',
    fabric: 'Georgette',
    colors: ['Saffron', 'Orange'],
    occasions: ['wedding', 'festival', 'ceremony'],
    sizes: ['Free Size'],
    variations: [
      {
        id: 'ps-002-v1',
        label: 'Saffron with Gold Border',
        colorName: 'Saffron',
        color: '#FF9933',
        stock: 8,
        sku: 'PS-002-SG',
      },
      {
        id: 'ps-002-v2',
        label: 'Deep Orange with Maroon Border',
        colorName: 'Deep Orange',
        color: '#E05C00',
        stock: 6,
        sku: 'PS-002-OM',
      },
    ],
    stock: 14,
    sku: 'PS-002',
    isFeatured: true,
    isBestseller: false,
    isNew: true,
    popularityScore: 85,
    specifications: [
      { label: 'Saree Length', value: '5.5 metres' },
      { label: 'Blouse Piece', value: 'Included (0.8 metres)' },
      { label: 'Fabric', value: 'Georgette' },
      { label: 'Technique', value: 'Bandhani (Tie & Dye)' },
      { label: 'Wash Care', value: 'Dry Clean Recommended' },
      { label: 'Origin', value: 'Rajasthan, India' },
    ],
    careInstructions: [
      'Dry clean recommended for first wash',
      'If hand washing, use mild detergent in cold water',
      'Do not soak for extended periods',
      'Dry in shade',
      'Iron on low heat on reverse side',
    ],
    blouseIncluded: true,
    metaTitle: 'Rajasthani Piliya Saree – Saffron Bandhani | Vastra Vilas',
    metaDescription:
      'Shop Rajasthani Bandhani Piliya Saree in saffron. Traditional tie-dye craft, georgette fabric. Perfect for Haldi ceremonies and festivals.',
    createdAt: '2024-11-05T00:00:00Z',
    updatedAt: '2024-11-05T00:00:00Z',
  },
  {
    id: 'ps-003',
    slug: 'rajasthani-piliya-saree-turmeric-cotton',
    name: 'Rajasthani Piliya Saree – Turmeric Cotton',
    category: 'piliya-saree',
    shortDescription:
      'Earthy turmeric-toned Piliya Saree in pure cotton with traditional Bagru block prints.',
    description: `This Piliya Saree in turmeric cotton brings an earthy, natural elegance to the traditional Haldi ceremony look. Crafted using the ancient Bagru block printing technique from Rajasthan, this saree features rich geometric and floral motifs.

Pure cotton construction ensures comfort during long ceremonies. The natural turmeric dye base symbolises prosperity and auspiciousness in Rajasthani tradition.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 1299,
    originalPrice: 1799,
    images: [
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
    fabric: 'Pure Cotton',
    colors: ['Turmeric', 'Golden Yellow'],
    occasions: ['wedding', 'ceremony', 'casual'],
    sizes: ['Free Size'],
    variations: [
      {
        id: 'ps-003-v1',
        label: 'Turmeric with Black Print',
        colorName: 'Turmeric',
        color: '#D4B547',
        stock: 12,
        sku: 'PS-003-TB',
      },
      {
        id: 'ps-003-v2',
        label: 'Golden Yellow with Indigo Print',
        colorName: 'Golden Yellow',
        color: '#E8C200',
        stock: 9,
        sku: 'PS-003-GI',
      },
    ],
    stock: 21,
    sku: 'PS-003',
    isFeatured: false,
    isBestseller: true,
    isNew: false,
    popularityScore: 78,
    specifications: [
      { label: 'Saree Length', value: '5.5 metres' },
      { label: 'Blouse Piece', value: 'Included (0.8 metres)' },
      { label: 'Fabric', value: 'Pure Cotton' },
      { label: 'Technique', value: 'Bagru Block Print' },
      { label: 'Wash Care', value: 'Hand Wash in Cold Water' },
      { label: 'Origin', value: 'Bagru, Rajasthan' },
    ],
    careInstructions: [
      'Hand wash in cold water with mild detergent',
      'Do not use bleach',
      'Dry in shade',
      'Iron on medium heat',
      'Natural dyes may slightly fade with washing – this is normal',
    ],
    blouseIncluded: true,
    createdAt: '2024-10-20T00:00:00Z',
    updatedAt: '2024-10-20T00:00:00Z',
  },

  // ═══════════════════════════════════════════════════════
  // HARYANVI LUGADI
  // ═══════════════════════════════════════════════════════
  {
    id: 'hl-001',
    slug: 'haryanvi-lugadi-red-mirror-work',
    name: 'Haryanvi Lugadi – Red with Mirror Work',
    category: 'haryanvi-lugadi',
    shortDescription:
      'Vibrant red Haryanvi Lugadi with traditional mirror work and folk embellishments. Perfect for Teej and regional festivals.',
    description: `A stunning representation of Haryana's folk textile tradition, this Lugadi features vibrant red fabric adorned with traditional mirror work (shisha embroidery) and bold folk embellishments.

Worn with great pride during Teej, Gangaur, and harvest celebrations, the Lugadi is a symbol of Haryanvi cultural identity. The distinctive draping style and bold design make it immediately recognisable as an authentic regional garment.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 1599,
    originalPrice: 2199,
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    fabric: 'Cotton',
    colors: ['Red', 'Crimson'],
    occasions: ['festival', 'ceremony', 'wedding', 'puja'],
    sizes: ['Free Size'],
    variations: [
      {
        id: 'hl-001-v1',
        label: 'Red with Gold Mirror Work',
        colorName: 'Red',
        color: '#CC0000',
        stock: 15,
        sku: 'HL-001-RG',
      },
      {
        id: 'hl-001-v2',
        label: 'Crimson with Silver Mirror Work',
        colorName: 'Crimson',
        color: '#990000',
        stock: 10,
        sku: 'HL-001-CS',
      },
    ],
    stock: 25,
    sku: 'HL-001',
    isFeatured: true,
    isBestseller: true,
    isNew: false,
    popularityScore: 88,
    specifications: [
      { label: 'Length', value: '5 metres' },
      { label: 'Fabric', value: 'Pure Cotton' },
      { label: 'Embellishment', value: 'Mirror Work (Shisha)' },
      { label: 'Style', value: 'Traditional Haryanvi Lugadi' },
      { label: 'Wash Care', value: 'Hand Wash Gently' },
      { label: 'Origin', value: 'Haryana, India' },
    ],
    careInstructions: [
      'Hand wash gently in cold water',
      'Do not rub mirror work area harshly',
      'Dry in shade, do not wring',
      'Iron on reverse side on low heat',
      'Store flat or folded, do not hang',
    ],
    metaTitle: 'Haryanvi Lugadi – Red Mirror Work | Vastra Vilas',
    metaDescription:
      'Shop authentic Haryanvi Lugadi in vibrant red with traditional mirror work. Perfect for Teej, Gangaur, and Haryanvi festivals.',
    createdAt: '2024-11-01T00:00:00Z',
    updatedAt: '2024-11-01T00:00:00Z',
  },
  {
    id: 'hl-002',
    slug: 'haryanvi-lugadi-green-block-print',
    name: 'Haryanvi Lugadi – Green Block Print',
    category: 'haryanvi-lugadi',
    shortDescription:
      'Fresh green Haryanvi Lugadi with traditional block print patterns and embroidered border.',
    description: `This Green Block Print Lugadi brings together the folk artistry of Haryana with traditional block-printing techniques. The refreshing green base symbolises the agricultural heritage of Haryana, making it especially popular during harvest festivals.

The bold border print and scattered motif design are characteristic of authentic Haryanvi textile traditions. Light and comfortable for all-day festival wear.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 1399,
    originalPrice: 1899,
    images: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    fabric: 'Pure Cotton',
    colors: ['Green', 'Forest Green'],
    occasions: ['festival', 'casual', 'ceremony', 'daily-wear'],
    sizes: ['Free Size'],
    variations: [
      {
        id: 'hl-002-v1',
        label: 'Fresh Green with Red Border',
        colorName: 'Fresh Green',
        color: '#228B22',
        stock: 12,
        sku: 'HL-002-GR',
      },
      {
        id: 'hl-002-v2',
        label: 'Forest Green with Maroon Border',
        colorName: 'Forest Green',
        color: '#1A5C1A',
        stock: 8,
        sku: 'HL-002-FM',
      },
    ],
    stock: 20,
    sku: 'HL-002',
    isFeatured: false,
    isBestseller: false,
    isNew: true,
    popularityScore: 72,
    specifications: [
      { label: 'Length', value: '5 metres' },
      { label: 'Fabric', value: 'Pure Cotton' },
      { label: 'Technique', value: 'Block Print + Hand Embroidery Border' },
      { label: 'Style', value: 'Traditional Haryanvi Lugadi' },
      { label: 'Wash Care', value: 'Hand Wash in Cold Water' },
      { label: 'Origin', value: 'Haryana, India' },
    ],
    careInstructions: [
      'Hand wash in cold water',
      'Use mild soap, avoid harsh detergents',
      'Dry in shade',
      'Iron on medium heat',
      'May be gently machine washed on delicate cycle after first wash',
    ],
    createdAt: '2024-11-10T00:00:00Z',
    updatedAt: '2024-11-10T00:00:00Z',
  },
  {
    id: 'hl-003',
    slug: 'haryanvi-lugadi-pink-floral-embroidery',
    name: 'Haryanvi Lugadi – Pink Floral Embroidery',
    category: 'haryanvi-lugadi',
    shortDescription:
      'Festive pink Lugadi with intricate hand-done floral embroidery, ideal for Teej celebrations.',
    description: `This beautifully embroidered pink Lugadi is a celebration of Haryanvi craftsmanship. The floral embroidery is done by skilled women artisans using traditional stitches that have been practised in Haryana for generations.

The bright pink colour is especially popular for Teej, the festival celebrating women and the monsoon season. This piece combines traditional craftsmanship with the vibrant spirit of Haryanvi folk culture.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 1899,
    originalPrice: 2599,
    images: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    fabric: 'Cotton',
    colors: ['Pink', 'Rose'],
    occasions: ['festival', 'ceremony', 'wedding'],
    sizes: ['Free Size'],
    variations: [
      {
        id: 'hl-003-v1',
        label: 'Bright Pink with White Embroidery',
        colorName: 'Bright Pink',
        color: '#FF69B4',
        stock: 9,
        sku: 'HL-003-PW',
      },
      {
        id: 'hl-003-v2',
        label: 'Rose Pink with Golden Embroidery',
        colorName: 'Rose Pink',
        color: '#E8A0BF',
        stock: 7,
        sku: 'HL-003-RG',
      },
    ],
    stock: 16,
    sku: 'HL-003',
    isFeatured: true,
    isBestseller: true,
    isNew: false,
    popularityScore: 81,
    specifications: [
      { label: 'Length', value: '5 metres' },
      { label: 'Fabric', value: 'Cotton' },
      { label: 'Embellishment', value: 'Hand Floral Embroidery' },
      { label: 'Style', value: 'Traditional Haryanvi Lugadi' },
      { label: 'Wash Care', value: 'Hand Wash Gently' },
      { label: 'Origin', value: 'Haryana, India' },
    ],
    careInstructions: [
      'Hand wash gently with mild detergent',
      'Do not rub embroidered areas',
      'Dry in shade',
      'Iron with cloth cover over embroidery',
      'Store flat to protect embroidery',
    ],
    createdAt: '2024-10-15T00:00:00Z',
    updatedAt: '2024-10-15T00:00:00Z',
  },

  // ═══════════════════════════════════════════════════════
  // TRADITIONAL LEHENGAS
  // ═══════════════════════════════════════════════════════
  {
    id: 'lh-001',
    slug: 'traditional-lehenga-maroon-bridal',
    name: 'Traditional Lehenga – Maroon Bridal',
    category: 'lehenga',
    shortDescription:
      'Exquisite maroon bridal lehenga with heavy embroidery and intricate Rajasthani gota-patti work.',
    description: `A magnificent bridal lehenga in deep maroon, embellished with traditional Rajasthani gota-patti (ribbon work) and hand-done embroidery. This three-piece set includes a beautifully embroidered lehenga skirt, blouse, and matching dupatta.

The rich maroon colour is considered auspicious in Rajasthani tradition and is a popular choice for brides and close family members at weddings. The gota-patti borders add a regal, festive touch characteristic of Rajasthani bridal attire.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 3499,
    originalPrice: 4999,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
    fabric: 'Art Silk',
    colors: ['Maroon', 'Deep Red'],
    occasions: ['wedding', 'ceremony', 'party'],
    sizes: ['S', 'M', 'L', 'XL'],
    variations: [
      {
        id: 'lh-001-v1',
        label: 'Maroon – Size S',
        colorName: 'Maroon',
        color: '#800020',
        size: 'S',
        stock: 3,
        sku: 'LH-001-MS',
      },
      {
        id: 'lh-001-v2',
        label: 'Maroon – Size M',
        colorName: 'Maroon',
        color: '#800020',
        size: 'M',
        stock: 5,
        sku: 'LH-001-MM',
      },
      {
        id: 'lh-001-v3',
        label: 'Maroon – Size L',
        colorName: 'Maroon',
        color: '#800020',
        size: 'L',
        stock: 4,
        sku: 'LH-001-ML',
      },
      {
        id: 'lh-001-v4',
        label: 'Maroon – Size XL',
        colorName: 'Maroon',
        color: '#800020',
        size: 'XL',
        stock: 3,
        sku: 'LH-001-MX',
      },
      {
        id: 'lh-001-v5',
        label: 'Deep Red – Size M',
        colorName: 'Deep Red',
        color: '#6B0000',
        size: 'M',
        stock: 4,
        sku: 'LH-001-DM',
      },
    ],
    stock: 19,
    sku: 'LH-001',
    isFeatured: true,
    isBestseller: true,
    isNew: false,
    popularityScore: 94,
    dupattaIncluded: true,
    specifications: [
      { label: 'Set Includes', value: 'Lehenga + Blouse + Dupatta' },
      { label: 'Fabric', value: 'Art Silk with Embroidery' },
      { label: 'Embellishment', value: 'Gota-Patti, Zari, Sequins' },
      { label: 'Lehenga Length', value: '42 inches (adjustable)' },
      { label: 'Dupatta', value: 'Included (2.5 metres)' },
      { label: 'Blouse', value: 'Semi-stitched (adjustable up to 42" bust)' },
    ],
    careInstructions: [
      'Dry clean only',
      'Do not wash at home – embellishments may be damaged',
      'Store in provided garment bag',
      'Iron on very low heat with cloth protection',
      'Handle gota-patti with care to prevent tearing',
    ],
    metaTitle: 'Traditional Maroon Bridal Lehenga – Gota-Patti | Vastra Vilas',
    metaDescription:
      'Shop traditional Rajasthani bridal lehenga in maroon with gota-patti embroidery. Full 3-piece set with blouse and dupatta. Perfect for weddings.',
    createdAt: '2024-10-01T00:00:00Z',
    updatedAt: '2024-11-01T00:00:00Z',
  },
  {
    id: 'lh-002',
    slug: 'traditional-lehenga-mustard-navratri',
    name: 'Traditional Lehenga – Mustard Navratri',
    category: 'lehenga',
    shortDescription:
      'Festive mustard lehenga with colourful embroidery panels, perfect for Navratri and dandiya nights.',
    description: `Celebrate the vibrant spirit of Navratri with this festive mustard lehenga. Featuring colourful embroidery panels inspired by Rajasthani folk art, this lehenga is designed for dancing, celebration, and pure festive joy.

The flared skirt construction allows for free movement during garba and dandiya raas. The matching blouse features traditional mirror work embellishments, and the dupatta can be worn multiple ways.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 2299,
    originalPrice: 3199,
    images: [
      "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=800&q=80',
    fabric: 'Cotton',
    colors: ['Mustard', 'Yellow'],
    occasions: ['festival', 'party', 'ceremony'],
    sizes: ['S', 'M', 'L', 'XL'],
    variations: [
      {
        id: 'lh-002-v1',
        label: 'Mustard – Size S',
        colorName: 'Mustard',
        color: '#D4A017',
        size: 'S',
        stock: 6,
        sku: 'LH-002-MS',
      },
      {
        id: 'lh-002-v2',
        label: 'Mustard – Size M',
        colorName: 'Mustard',
        color: '#D4A017',
        size: 'M',
        stock: 8,
        sku: 'LH-002-MM',
      },
      {
        id: 'lh-002-v3',
        label: 'Mustard – Size L',
        colorName: 'Mustard',
        color: '#D4A017',
        size: 'L',
        stock: 7,
        sku: 'LH-002-ML',
      },
      {
        id: 'lh-002-v4',
        label: 'Mustard – Size XL',
        colorName: 'Mustard',
        color: '#D4A017',
        size: 'XL',
        stock: 5,
        sku: 'LH-002-MX',
      },
    ],
    stock: 26,
    sku: 'LH-002',
    isFeatured: true,
    isBestseller: false,
    isNew: true,
    popularityScore: 76,
    dupattaIncluded: true,
    specifications: [
      { label: 'Set Includes', value: 'Lehenga + Blouse + Dupatta' },
      { label: 'Fabric', value: 'Cotton with Embroidery Panels' },
      { label: 'Embellishment', value: 'Multi-colour Embroidery, Mirror Work' },
      { label: 'Lehenga Length', value: '42 inches' },
      { label: 'Flare', value: 'Full Flare (ideal for garba)' },
      { label: 'Blouse', value: 'Semi-stitched' },
    ],
    careInstructions: [
      'Hand wash gently with mild detergent',
      'Wash embroidered panels very gently',
      'Dry in shade',
      'Iron on medium heat with cloth cover',
      'Do not wring',
    ],
    createdAt: '2024-10-15T00:00:00Z',
    updatedAt: '2024-10-15T00:00:00Z',
  },
  {
    id: 'lh-003',
    slug: 'traditional-lehenga-blue-bandhani',
    name: 'Traditional Lehenga – Blue Bandhani',
    category: 'lehenga',
    shortDescription:
      'Elegant blue Bandhani lehenga with traditional tie-dye patterns and golden border work.',
    description: `A graceful celebration of Rajasthan's Bandhani craft, this blue lehenga features the iconic tie-and-dye patterns in a stunning blue palette. The golden border and dupatta add a festive elegance to the traditional design.

This versatile lehenga works beautifully for a wide range of occasions—from weddings and engagement ceremonies to Navratri and regional festivals. The Bandhani technique ensures that each piece has its own unique pattern.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 2799,
    originalPrice: 3799,
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80',
    fabric: 'Georgette',
    colors: ['Blue', 'Royal Blue', 'Cobalt'],
    occasions: ['wedding', 'festival', 'party', 'ceremony'],
    sizes: ['S', 'M', 'L', 'XL'],
    variations: [
      {
        id: 'lh-003-v1',
        label: 'Royal Blue – Size S',
        colorName: 'Royal Blue',
        color: '#1E3A8A',
        size: 'S',
        stock: 4,
        sku: 'LH-003-BS',
      },
      {
        id: 'lh-003-v2',
        label: 'Royal Blue – Size M',
        colorName: 'Royal Blue',
        color: '#1E3A8A',
        size: 'M',
        stock: 6,
        sku: 'LH-003-BM',
      },
      {
        id: 'lh-003-v3',
        label: 'Royal Blue – Size L',
        colorName: 'Royal Blue',
        color: '#1E3A8A',
        size: 'L',
        stock: 5,
        sku: 'LH-003-BL',
      },
      {
        id: 'lh-003-v4',
        label: 'Cobalt Blue – Size M',
        colorName: 'Cobalt',
        color: '#0047AB',
        size: 'M',
        stock: 5,
        sku: 'LH-003-CM',
      },
    ],
    stock: 20,
    sku: 'LH-003',
    isFeatured: false,
    isBestseller: true,
    isNew: false,
    popularityScore: 83,
    dupattaIncluded: true,
    specifications: [
      { label: 'Set Includes', value: 'Lehenga + Blouse + Dupatta' },
      { label: 'Fabric', value: 'Georgette' },
      { label: 'Technique', value: 'Bandhani (Tie & Dye)' },
      { label: 'Border', value: 'Zari / Golden Thread Work' },
      { label: 'Lehenga Length', value: '42 inches' },
      { label: 'Blouse', value: 'Semi-stitched' },
    ],
    careInstructions: [
      'Dry clean recommended',
      'If hand washing, use cold water and mild shampoo',
      'Do not soak',
      'Dry in shade',
      'Iron inside out on low heat',
    ],
    createdAt: '2024-11-01T00:00:00Z',
    updatedAt: '2024-11-01T00:00:00Z',
  },

  // ═══════════════════════════════════════════════════════
  // RAJASTHANI SAREES
  // ═══════════════════════════════════════════════════════
  {
    id: 'rs-001',
    slug: 'rajasthani-kota-doria-saree-cream',
    name: 'Rajasthani Kota Doria Saree – Cream',
    category: 'rajasthani-saree',
    shortDescription:
      'Lightweight Kota Doria saree in classic cream with delicate Zari weave. Elegant and breathable.',
    description: `The Kota Doria saree is one of Rajasthan's most treasured weaving traditions, originating from the town of Kota. Known for its distinctive square-check pattern (khat), this saree is woven using a combination of cotton and silk threads on traditional handlooms.

This cream Kota Doria saree features delicate golden Zari work in the border and pallu. Its exceptionally lightweight and breathable fabric makes it perfect for warm weather, while its elegance makes it suitable for formal occasions.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 2199,
    originalPrice: 2999,
    images: [
      "https://images.unsplash.com/photo-1617059063772-34532796cdb5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1617059063772-34532796cdb5?auto=format&fit=crop&w=800&q=80',
    fabric: 'Kota Doria',
    colors: ['Cream', 'Off-White', 'Ivory'],
    occasions: ['casual', 'party', 'ceremony', 'wedding'],
    sizes: ['Free Size'],
    variations: [
      {
        id: 'rs-001-v1',
        label: 'Cream with Gold Zari',
        colorName: 'Cream',
        color: '#FFFDD0',
        stock: 10,
        sku: 'RS-001-CG',
      },
      {
        id: 'rs-001-v2',
        label: 'Ivory with Silver Zari',
        colorName: 'Ivory',
        color: '#FFFFF0',
        stock: 8,
        sku: 'RS-001-IS',
      },
    ],
    stock: 18,
    sku: 'RS-001',
    isFeatured: true,
    isBestseller: true,
    isNew: false,
    popularityScore: 90,
    specifications: [
      { label: 'Saree Length', value: '5.5 metres' },
      { label: 'Blouse Piece', value: 'Included (0.8 metres)' },
      { label: 'Fabric', value: 'Kota Doria (Cotton + Silk weave)' },
      { label: 'Weave', value: 'Traditional Handloom Khat Pattern' },
      { label: 'Border', value: 'Zari Work' },
      { label: 'Origin', value: 'Kota, Rajasthan' },
      { label: 'GI Status', value: 'Geographical Indication Tagged Product' },
    ],
    careInstructions: [
      'Dry clean recommended',
      'If hand washing, use cold water and very mild detergent',
      'Do not wring – squeeze gently',
      'Dry in shade, do not expose to direct sun',
      'Iron on medium heat while slightly damp',
      'Store in muslin cloth to prevent yellowing',
    ],
    blouseIncluded: true,
    metaTitle: 'Kota Doria Saree – Cream with Zari | Vastra Vilas',
    metaDescription:
      'Shop authentic handloom Kota Doria saree in cream. Lightweight GI-tagged Rajasthani weave with Zari border. Perfect for all occasions.',
    createdAt: '2024-09-15T00:00:00Z',
    updatedAt: '2024-11-01T00:00:00Z',
  },
  {
    id: 'rs-002',
    slug: 'rajasthani-bandhani-saree-pink',
    name: 'Rajasthani Bandhani Saree – Pink',
    category: 'rajasthani-saree',
    shortDescription:
      'Vibrant pink Bandhani saree with traditional tie-dye dots and contrasting border. A festival favourite.',
    description: `Bandhani (or Bandhej) is one of Rajasthan's oldest and most celebrated textile arts. This pink Bandhani saree showcases the intricate tie-and-dye technique where thousands of tiny dots are created by hand-tying small sections of fabric before dyeing.

The vibrant pink base with the classic dot pattern and contrasting Zari border makes this saree a joyful choice for festivals, celebrations, and special occasions. Each Bandhani piece is unique, as the hand-tying process creates natural variations.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 1899,
    originalPrice: 2699,
    images: [
      "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617059063772-34532796cdb5?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=80',
    fabric: 'Georgette',
    colors: ['Pink', 'Hot Pink', 'Rose'],
    occasions: ['festival', 'party', 'casual', 'ceremony'],
    sizes: ['Free Size'],
    variations: [
      {
        id: 'rs-002-v1',
        label: 'Hot Pink with Maroon Border',
        colorName: 'Hot Pink',
        color: '#FF69B4',
        stock: 12,
        sku: 'RS-002-PM',
      },
      {
        id: 'rs-002-v2',
        label: 'Rose Pink with Golden Border',
        colorName: 'Rose Pink',
        color: '#E8A0BF',
        stock: 9,
        sku: 'RS-002-RG',
      },
      {
        id: 'rs-002-v3',
        label: 'Deep Pink with Green Border',
        colorName: 'Deep Pink',
        color: '#C71585',
        stock: 7,
        sku: 'RS-002-DG',
      },
    ],
    stock: 28,
    sku: 'RS-002',
    isFeatured: true,
    isBestseller: false,
    isNew: true,
    popularityScore: 87,
    specifications: [
      { label: 'Saree Length', value: '5.5 metres' },
      { label: 'Blouse Piece', value: 'Included (0.8 metres)' },
      { label: 'Fabric', value: 'Georgette' },
      { label: 'Technique', value: 'Bandhani / Bandhej (Tie & Dye)' },
      { label: 'Border', value: 'Zari Work Border' },
      { label: 'Origin', value: 'Jaipur / Jodhpur, Rajasthan' },
    ],
    careInstructions: [
      'Dry clean for first 2–3 washes',
      'Subsequent hand washing in cold water with mild detergent',
      'Do not soak or wring',
      'Dry in shade',
      'Iron on low heat on reverse side',
      'Each wash may slightly soften the colour – this is natural for Bandhani',
    ],
    blouseIncluded: true,
    createdAt: '2024-11-05T00:00:00Z',
    updatedAt: '2024-11-05T00:00:00Z',
  },
  {
    id: 'rs-003',
    slug: 'rajasthani-bagru-print-saree-indigo',
    name: 'Rajasthani Bagru Print Saree – Indigo',
    category: 'rajasthani-saree',
    shortDescription:
      'Earthy indigo Bagru block-print saree with traditional geometric motifs. A masterpiece of Rajasthani craft.',
    description: `Bagru is a small town near Jaipur renowned for its centuries-old natural dyeing and block-printing traditions. This indigo Bagru print saree is crafted using natural indigo dye and hand-carved wooden printing blocks, resulting in a saree with deep cultural and artistic heritage.

The geometric motifs and earthy indigo tones make this saree a timeless piece that works beautifully for casual elegance, art appreciation, and cultural events. The natural dye process is eco-friendly and gives each saree a distinct, organic character.

⚠️ Note: This is a demonstration product. Actual product specifications and pricing will be updated when inventory is finalised.`,
    price: 1699,
    originalPrice: 2299,
    images: [
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80"
],
    thumbnail: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=800&q=80',
    fabric: 'Pure Cotton',
    colors: ['Indigo', 'Blue', 'Navy'],
    occasions: ['casual', 'daily-wear', 'festival', 'party'],
    sizes: ['Free Size'],
    variations: [
      {
        id: 'rs-003-v1',
        label: 'Indigo with White Print',
        colorName: 'Indigo',
        color: '#3F00FF',
        stock: 15,
        sku: 'RS-003-IW',
      },
      {
        id: 'rs-003-v2',
        label: 'Deep Navy with Red Print',
        colorName: 'Deep Navy',
        color: '#001F5B',
        stock: 11,
        sku: 'RS-003-NR',
      },
    ],
    stock: 26,
    sku: 'RS-003',
    isFeatured: false,
    isBestseller: true,
    isNew: false,
    popularityScore: 79,
    specifications: [
      { label: 'Saree Length', value: '5.5 metres' },
      { label: 'Blouse Piece', value: 'Included (0.8 metres)' },
      { label: 'Fabric', value: 'Pure Cotton' },
      { label: 'Technique', value: 'Bagru Natural Dye + Block Print' },
      { label: 'Dye', value: 'Natural Indigo (Eco-friendly)' },
      { label: 'Origin', value: 'Bagru, Near Jaipur, Rajasthan' },
    ],
    careInstructions: [
      'Hand wash separately in cold water',
      'Use mild soap, no bleach',
      'Colour may slightly bleed in first wash – wash separately',
      'Dry in shade to preserve indigo depth',
      'Iron on medium heat',
      'Natural dyes evolve beautifully with wear and washing',
    ],
    blouseIncluded: true,
    createdAt: '2024-10-10T00:00:00Z',
    updatedAt: '2024-10-10T00:00:00Z',
  },
];

// ── Helper Functions ─────────────────────────────────────────────────────────

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isFeatured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter(p => p.isBestseller);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(p => p.id !== product.id && p.category === product.category)
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, limit);
}

export function getDiscountPercentage(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function getAllColors(): string[] {
  const colors = new Set<string>();
  products.forEach(p => p.colors.forEach(c => colors.add(c)));
  return Array.from(colors).sort();
}

export function getAllFabrics(): string[] {
  const fabrics = new Set<string>();
  products.forEach(p => fabrics.add(p.fabric));
  return Array.from(fabrics).sort();
}

export function getAllOccasions(): string[] {
  const occasions = new Set<string>();
  products.forEach(p => p.occasions.forEach(o => occasions.add(o)));
  return Array.from(occasions).sort();
}
