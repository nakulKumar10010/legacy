const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const dirs = [
  'public/images/products/piliya-saree',
  'public/images/products/haryanvi-lugadi',
  'public/images/products/lehenga',
  'public/images/products/rajasthani-saree',
  'public/images/collections',
  'public/images/banners',
  'public/images/patterns'
];

dirs.forEach(d => fs.mkdirSync(path.join(root, d), { recursive: true }));

function generateSvg(title, subtitle, color1, color2, icon) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${color1}" />
      <stop offset="100%" stop-color="${color2}" />
    </linearGradient>
    <pattern id="pat" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="20" cy="20" r="1.5" fill="#FAF6F0" opacity="0.1"/>
      <path d="M20 20 L24 16 L20 12 L16 16 Z" fill="#B8860B" opacity="0.12"/>
    </pattern>
  </defs>
  <rect width="600" height="800" fill="url(#g)"/>
  <rect width="600" height="800" fill="url(#pat)"/>
  <rect x="24" y="24" width="552" height="752" fill="none" stroke="#FAF6F0" stroke-width="1.5" stroke-dasharray="6,6" opacity="0.35"/>
  <rect x="34" y="34" width="532" height="732" fill="none" stroke="#B8860B" stroke-width="1" opacity="0.5"/>
  <circle cx="300" cy="340" r="75" fill="#000000" opacity="0.15"/>
  <text x="300" y="360" font-size="56" text-anchor="middle">${icon}</text>
  <text x="300" y="445" font-family="'Cormorant Garamond', Georgia, serif" font-size="28" font-weight="bold" fill="#FAF6F0" text-anchor="middle">${title}</text>
  <text x="300" y="480" font-family="sans-serif" font-size="13" font-weight="600" fill="#FDEFC3" text-anchor="middle" letter-spacing="3">${subtitle}</text>
  <text x="300" y="520" font-family="sans-serif" font-size="11" fill="#FAF6F0" opacity="0.75" text-anchor="middle">DEMO PRODUCT IMAGE</text>
  <text x="300" y="740" font-family="sans-serif" font-size="10" fill="#FAF6F0" opacity="0.5" text-anchor="middle">Vastra Vilas ✦ Traditional Ethnic Wear</text>
</svg>`;
}

const items = [
  // Piliya Sarees
  { path: 'public/images/products/piliya-saree/ps-001-1.jpg', title: 'Yellow Block Print', sub: 'RAJASTHANI PILIYA SAREE', c1: '#B78A02', c2: '#D4A017', icon: '🌸' },
  { path: 'public/images/products/piliya-saree/ps-001-2.jpg', title: 'Yellow Block Print (Pallu)', sub: 'HAND BLOCK DETAIL', c1: '#B78A02', c2: '#C49A0F', icon: '✨' },
  { path: 'public/images/products/piliya-saree/ps-001-3.jpg', title: 'Yellow Block Print (Border)', sub: 'BORDER & BLOUSE DETAIL', c1: '#B78A02', c2: '#A57C00', icon: '🪡' },
  { path: 'public/images/products/piliya-saree/ps-002-1.jpg', title: 'Saffron Bandhani', sub: 'TIE & DYE CRAFT', c1: '#D95300', c2: '#FF8C00', icon: '🏵️' },
  { path: 'public/images/products/piliya-saree/ps-002-2.jpg', title: 'Saffron Bandhani (Drape)', sub: 'GEORGETTE BANDHANI', c1: '#D95300', c2: '#E06600', icon: '✨' },
  { path: 'public/images/products/piliya-saree/ps-003-1.jpg', title: 'Turmeric Cotton', sub: 'BAGRU NATURAL DYE', c1: '#A8870A', c2: '#CCA01D', icon: '🌿' },
  { path: 'public/images/products/piliya-saree/ps-003-2.jpg', title: 'Turmeric Cotton (Motif)', sub: 'PURE COTTON WEAVE', c1: '#A8870A', c2: '#BFA028', icon: '🌸' },

  // Lugadi
  { path: 'public/images/products/haryanvi-lugadi/hl-001-1.jpg', title: 'Red Mirror Work', sub: 'HARYANVI LUGADI', c1: '#8B0000', c2: '#B22222', icon: '🪞' },
  { path: 'public/images/products/haryanvi-lugadi/hl-001-2.jpg', title: 'Red Mirror Work (Close-up)', sub: 'SHISHA EMBROIDERY', c1: '#8B0000', c2: '#990000', icon: '✨' },
  { path: 'public/images/products/haryanvi-lugadi/hl-001-3.jpg', title: 'Red Mirror Work (Border)', sub: 'FOLK LACE & GOTA', c1: '#8B0000', c2: '#A30000', icon: '🪡' },
  { path: 'public/images/products/haryanvi-lugadi/hl-002-1.jpg', title: 'Green Block Print', sub: 'HARVEST FOLK MOTIFS', c1: '#1B4D2E', c2: '#2E8B57', icon: '🌱' },
  { path: 'public/images/products/haryanvi-lugadi/hl-002-2.jpg', title: 'Green Block Print (Drape)', sub: 'PURE COTTON LUGADI', c1: '#1B4D2E', c2: '#227042', icon: '✨' },
  { path: 'public/images/products/haryanvi-lugadi/hl-003-1.jpg', title: 'Pink Floral Embroidery', sub: 'TEEJ SPECIAL DRAPE', c1: '#9C276A', c2: '#D81B60', icon: '🌺' },
  { path: 'public/images/products/haryanvi-lugadi/hl-003-2.jpg', title: 'Pink Floral (Border)', sub: 'HAND THREAD WORK', c1: '#9C276A', c2: '#C2185B', icon: '🪡' },

  // Lehengas
  { path: 'public/images/products/lehenga/lh-001-1.jpg', title: 'Maroon Bridal Lehenga', sub: 'GOTA-PATTI & ZARI', c1: '#4A0E17', c2: '#781D28', icon: '👑' },
  { path: 'public/images/products/lehenga/lh-001-2.jpg', title: 'Maroon Bridal (Blouse & Flare)', sub: '3-PIECE BRIDAL SET', c1: '#4A0E17', c2: '#6B1420', icon: '✨' },
  { path: 'public/images/products/lehenga/lh-001-3.jpg', title: 'Maroon Bridal (Dupatta)', sub: 'HEAVY BORDER EMBELLISHMENT', c1: '#4A0E17', c2: '#5E111C', icon: '🪡' },
  { path: 'public/images/products/lehenga/lh-002-1.jpg', title: 'Mustard Navratri Lehenga', sub: 'GARBA & FESTIVE FLARE', c1: '#9E7B06', c2: '#D4A017', icon: '💃' },
  { path: 'public/images/products/lehenga/lh-002-2.jpg', title: 'Mustard Navratri (Flare)', sub: 'MIRROR & MULTI-THREAD', c1: '#9E7B06', c2: '#B88E07', icon: '✨' },
  { path: 'public/images/products/lehenga/lh-003-1.jpg', title: 'Blue Bandhani Lehenga', sub: 'ROYAL BLUE TIE-DYE', c1: '#0F2B5C', c2: '#1E4C9A', icon: '💙' },
  { path: 'public/images/products/lehenga/lh-003-2.jpg', title: 'Blue Bandhani (Dupatta)', sub: 'GEORGETTE FLARE', c1: '#0F2B5C', c2: '#193E7D', icon: '✨' },

  // Rajasthani Sarees
  { path: 'public/images/products/rajasthani-saree/rs-001-1.jpg', title: 'Cream Kota Doria', sub: 'HANDLOOM KHAT WEAVE', c1: '#7A6B52', c2: '#A89679', icon: '🌾' },
  { path: 'public/images/products/rajasthani-saree/rs-001-2.jpg', title: 'Cream Kota Doria (Zari)', sub: 'GOLD ZARI WEFT', c1: '#7A6B52', c2: '#918063', icon: '✨' },
  { path: 'public/images/products/rajasthani-saree/rs-001-3.jpg', title: 'Cream Kota Doria (Pallu)', sub: 'BREATHABLE ROYAL WEAVE', c1: '#7A6B52', c2: '#85755A', icon: '🪡' },
  { path: 'public/images/products/rajasthani-saree/rs-002-1.jpg', title: 'Pink Bandhani Saree', sub: 'JAIPUR TIE & DYE', c1: '#880E4F', c2: '#C2185B', icon: '🌸' },
  { path: 'public/images/products/rajasthani-saree/rs-002-2.jpg', title: 'Pink Bandhani (Pallu)', sub: 'CLASSIC DOT PATTERN', c1: '#880E4F', c2: '#AD1457', icon: '✨' },
  { path: 'public/images/products/rajasthani-saree/rs-003-1.jpg', title: 'Indigo Bagru Print', sub: 'NATURAL INDIGO DYE', c1: '#102A45', c2: '#1A446C', icon: '💠' },
  { path: 'public/images/products/rajasthani-saree/rs-003-2.jpg', title: 'Indigo Bagru (Motif)', sub: 'WOODEN BLOCK ART', c1: '#102A45', c2: '#15375A', icon: '🎨' },

  // Collections
  { path: 'public/images/collections/piliya-saree-collection.jpg', title: 'Rajasthani Piliya', sub: 'AUSPICIOUS CEREMONIAL WEAR', c1: '#8C6A03', c2: '#D4A017', icon: '🌸' },
  { path: 'public/images/collections/haryanvi-lugadi-collection.jpg', title: 'Haryanvi Lugadi', sub: 'REGIONAL FOLK TRADITION', c1: '#6B0A0A', c2: '#A81D1D', icon: '🪞' },
  { path: 'public/images/collections/lehenga-collection.jpg', title: 'Traditional Lehengas', sub: 'BRIDAL & NAVRATRI FESTIVE', c1: '#420A16', c2: '#781D28', icon: '👑' },
  { path: 'public/images/collections/rajasthani-saree-collection.jpg', title: 'Rajasthani Sarees', sub: 'KOTA DORIA & BANDHANI', c1: '#102A45', c2: '#6B1A1A', icon: '✨' },

  // Banners
  { path: 'public/images/banners/hero-main.jpg', title: 'Tradition Woven Into Every Thread', sub: 'VASTRA VILAS COLLECTION', c1: '#3D0F0F', c2: '#6B1A1A', icon: '🌸' },
  { path: 'public/images/banners/heritage-section.jpg', title: 'Living Regional Heritage', sub: 'CENTURIES OF CRAFTSMANSHIP', c1: '#2D0A0A', c2: '#4A1010', icon: '🪡' },
  { path: 'public/images/banners/og-default.jpg', title: 'Vastra Vilas', sub: 'AUTHENTIC INDIAN ETHNIC WEAR', c1: '#3D0F0F', c2: '#6B1A1A', icon: '🌸' },
];

items.forEach(it => {
  const full = path.join(root, it.path);
  fs.writeFileSync(full, generateSvg(it.title, it.sub, it.c1, it.c2, it.icon), 'utf8');
});

console.log('Successfully generated ' + items.length + ' placeholder assets.');
