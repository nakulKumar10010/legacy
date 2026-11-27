# Vastra Vilas – Premium Indian Ethnic Wear E-Commerce Website

An authentic, production-grade e-commerce website designed and engineered for Indian traditional ethnic wear—specialising in **Rajasthani Piliya Sarees**, **Haryanvi Lugadi**, **Traditional Lehengas**, and **Rajasthani Sarees**.

Built with a modern static-first architecture using **Astro.js**, **TypeScript**, and **Tailwind CSS**. Designed specifically for businesses that take direct, personalised order enquiries via **WhatsApp** without the overhead or fees of payment gateways.

---

## 🌟 Key Features

- **Royal Indian Ethnic Visual Identity**: Deep Maroon, Mustard Yellow, Warm Ivory, Antique Gold, Earthy Brown, and Charcoal with elegant Cormorant Garamond serif and DM Sans typography.
- **WhatsApp Order Enquiry Flow**: Seamless cart-to-WhatsApp conversion generating rich, formatted order summaries with customer name, phone, pincode, line items, variations, unit prices, and estimated totals.
- **Dynamic Product Catalogue**: Type-safe catalogue with support for sizes, fabric types, color variants, care instructions, specifications, and related items.
- **Advanced Shop Filtering & Search**: Instant client-side search and filtering by Category, Price Range, Fabric, Occasion, and Stock Status, plus 5-way sorting (Price, Newest, Popular, Featured).
- **Persistent Cart & Wishlist**: Real-time bag and wishlist counters powered by browser `localStorage` across all pages.
- **Full SEO & Structured Data**: Pre-configured JSON-LD Schema (`Organization`, `Product`, `BreadcrumbList`), OpenGraph meta tags, canonical links, auto-generated `sitemap.xml`, and `robots.txt`.
- **Multilingual Architecture**: Ready-to-expand translation dictionary (`en.ts`, `hi.ts`).
- **100% Accessible & Responsive**: Mobile-first responsive layouts, drawer navigation, accessible ARIA labels, and WCAG AA contrast.

---

## 📂 Project Structure

```
legacy/
├── public/
│   ├── favicon.svg               # Brand monogram favicon
│   ├── robots.txt                # Search crawler instructions
│   └── images/
│       ├── products/             # Product photography (categorised)
│       ├── collections/          # Category banners & cards
│       ├── banners/              # Hero & heritage editorial banners
│       └── patterns/             # Traditional Indian motifs & textures
├── src/
│   ├── components/               # Reusable Astro UI components
│   │   ├── AnnouncementBar.astro # Top marquee ticker
│   │   ├── Breadcrumbs.astro     # Semantic schema breadcrumbs
│   │   ├── CategoryCard.astro    # Collection highlight cards
│   │   ├── Footer.astro          # Comprehensive brand footer
│   │   ├── Header.astro          # Sticky navigation with live counts
│   │   ├── Hero.astro            # Full-width fashion hero banner
│   │   ├── ProductCard.astro     # Reusable product card with wishlist & quick-add
│   │   └── WhatsAppButton.astro  # Global floating pulse WhatsApp action
│   ├── data/
│   │   ├── siteConfig.ts         # CENTRAL CONFIG: Brand name, WhatsApp, contact
│   │   ├── categories.ts         # Category metadata and descriptions
│   │   └── products.ts           # Central product catalogue & helper utilities
│   ├── i18n/
│   │   ├── en.ts                 # English UI dictionary
│   │   ├── hi.ts                 # Hindi UI dictionary (future-ready)
│   │   └── index.ts              # Translation helper
│   ├── layouts/
│   │   └── BaseLayout.astro      # Master layout with SEO & global scripts
│   ├── lib/
│   │   ├── cart.ts               # LocalStorage cart management
│   │   ├── wishlist.ts           # LocalStorage wishlist management
│   │   ├── whatsapp.ts           # Formatted WhatsApp message generator
│   │   ├── search.ts             # Client search & filtering logic
│   │   └── currency.ts           # INR formatting helper
│   ├── pages/
│   │   ├── index.astro           # Homepage
│   │   ├── shop.astro            # Filterable product grid
│   │   ├── cart.astro            # Cart & WhatsApp checkout modal
│   │   ├── wishlist.astro        # Saved items page
│   │   ├── about.astro           # Brand story & heritage
│   │   ├── contact.astro         # Contact info & customer enquiry form
│   │   ├── faq.astro             # Frequently asked questions
│   │   ├── shipping-policy.astro # Shipping & delivery terms
│   │   ├── return-policy.astro   # Returns, damaged parcel & exchange policy
│   │   ├── privacy.astro         # Privacy policy
│   │   ├── terms.astro           # Terms & conditions
│   │   ├── sitemap.xml.ts        # Dynamic XML sitemap
│   │   ├── categories/           # 4 collection pages
│   │   └── products/[slug].astro # Dynamic product detail pages
│   ├── styles/
│   │   └── global.css            # Tailwind layers & custom design tokens
│   └── types/
│       └── product.ts            # TypeScript product, variation & cart models
├── scripts/
│   └── generate-assets.cjs       # Generates placeholder SVGs for all products
├── astro.config.mjs              # Astro configuration
├── tailwind.config.mjs           # Tailwind theme & Indian ethnic palette
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or later (v20+ recommended)
- **npm** or **pnpm**

### 1. Installation
Install project dependencies:
```bash
npm install
```

### 2. Generate Demonstration Assets
To generate all placeholder photography and collection assets:
```bash
npm run generate:assets
```

### 3. Development Server
Start the development server:
```bash
npm run dev
```
*(To run in background mode per repository rules: `astro dev --background`)*

Open your browser at:
```
http://localhost:4321
```

### 4. Production Build
Verify static compilation of all 27+ pages and dynamic routes:
```bash
npm run build
```

### 5. Preview Production Build
Preview the generated static website locally:
```bash
npm run preview
```

---

## 🛠️ How to Manage and Customise the Website

Everything is designed so a business owner can easily update products, prices, and contact information without touching complex code.

### 1. How to Update WhatsApp Number & Brand Name
Open `src/data/siteConfig.ts`:
```typescript
export const siteConfig = {
  brandName: 'Vastra Vilas',         // ← Change to your official business name
  whatsappNumber: '919999999999',    // ← Change: country code (91) + 10-digit number (no + or spaces)
  phone: '+91 99999 99999',          // ← Display phone number
  email: 'hello@vastravilas.in',     // ← Contact email
  address: {
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302001',
  },
  // ...
};
```
Every page, header, footer, WhatsApp link, and policy page automatically updates.

---

### 2. How to Add a New Product
Open `src/data/products.ts` and add a new entry to the `products` array:

```typescript
{
  id: 'ps-004',
  slug: 'rajasthani-piliya-saree-maroon-border',
  name: 'Rajasthani Piliya Saree – Maroon Border',
  category: 'piliya-saree',
  shortDescription: 'Classic yellow Piliya with hand-block print and deep maroon border.',
  description: 'Full description of the saree, occasions, and fabric details...',
  price: 1599,                      // Selling price in ₹
  originalPrice: 2199,              // MRP for discount calculation
  images: [
    '/images/products/piliya-saree/ps-004-1.jpg',
    '/images/products/piliya-saree/ps-004-2.jpg',
  ],
  thumbnail: '/images/products/piliya-saree/ps-004-1.jpg',
  fabric: 'Pure Cotton',
  colors: ['Yellow', 'Maroon'],
  occasions: ['wedding', 'ceremony'],
  sizes: ['Free Size'],
  stock: 15,
  sku: 'PS-004',
  isFeatured: true,                 // Set true to show on homepage
  isBestseller: false,              // Set true for bestselling section
  popularityScore: 85,
  createdAt: '2024-11-20T00:00:00Z',
  updatedAt: '2024-11-20T00:00:00Z',
}
```

---

### 3. How to Upload Product Photographs
1. Save high-resolution photographs (portrait orientation `3:4` or `4:5` ratio, around 800×1000px).
2. Place them into the corresponding folder inside `public/images/products/`:
   - `public/images/products/piliya-saree/`
   - `public/images/products/haryanvi-lugadi/`
   - `public/images/products/lehenga/`
   - `public/images/products/rajasthani-saree/`
3. Reference them in `src/data/products.ts` using the public path (e.g. `images: ['/images/products/piliya-saree/my-saree.jpg']`).

---

### 4. How to Update Product Variations
Products can have variations with custom colors, sizes, or individual stock levels:
```typescript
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
    stock: 0,                       // 0 automatically disables the variation button
    sku: 'PS-001-MM',
  }
]
```

---

### 5. How to Change Brand Colors & Themes
Open `tailwind.config.mjs` to adjust colors:
```javascript
colors: {
  maroon:  { DEFAULT: '#6B1A1A', ... },
  mustard: { DEFAULT: '#C49A0F', ... },
  ivory:   { DEFAULT: '#FAF6F0', ... },
  gold:    { DEFAULT: '#B8860B', ... },
  charcoal:{ DEFAULT: '#2D2D2D', ... },
}
```

---

## 🌐 Deployment

Because this project is built as a static Astro site, it can be deployed for free on any modern hosting provider:

### Vercel / Netlify / Cloudflare Pages / GitHub Pages
1. Connect your Git repository.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Node version: `20+`

No database or server maintenance is required.

---

## 📄 License
All rights reserved © Vastra Vilas. Traditional designs and content prepared for Indian Ethnic Wear retail.
