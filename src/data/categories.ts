// ============================================================
// CATEGORIES CONFIGURATION
// Vastra Vilas - Indian Ethnic Wear
// ============================================================

export interface CategoryInfo {
  id: string;
  slug: string;
  name: string;
  pluralName: string;
  shortDescription: string;
  description: string;
  image: string;
  heroImage: string;
  color: string;          // accent color for category
  pageUrl: string;
  metaTitle: string;
  metaDescription: string;
  features: string[];
}

export const categories: CategoryInfo[] = [
  {
    id: 'piliya-saree',
    slug: 'piliya-saree',
    name: 'Rajasthani Piliya Saree',
    pluralName: 'Rajasthani Piliya Sarees',
    shortDescription: 'Traditional yellow-toned sarees worn during auspicious Rajasthani ceremonies.',
    description:
      'The Piliya Saree is a beloved traditional garment from Rajasthan, characterised by its vibrant yellow hues and intricate hand-block prints. Worn during weddings, Haldi ceremonies, and festivals, this saree carries deep cultural significance. Each piece is crafted with attention to traditional dyeing and printing techniques passed down through generations.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=80',
    color: '#D4A017',
    pageUrl: '/categories/piliya-saree',
    metaTitle: 'Rajasthani Piliya Saree Collection – Vastra Vilas',
    metaDescription:
      'Shop authentic Rajasthani Piliya Sarees. Traditional yellow sarees for Haldi ceremonies, weddings and festivals. Hand-block printed, vibrant colours.',
    features: [
      'Traditional Rajasthani hand-block prints',
      'Vibrant yellow and saffron hues',
      'Perfect for Haldi & wedding ceremonies',
      'Lightweight and comfortable fabrics',
    ],
  },
  {
    id: 'haryanvi-lugadi',
    slug: 'haryanvi-lugadi',
    name: 'Haryanvi Lugadi',
    pluralName: 'Haryanvi Lugadis',
    shortDescription: 'Traditional Haryanvi drape worn by women during regional festivals and ceremonies.',
    description:
      'The Lugadi is an iconic traditional garment from Haryana, representing the vibrant folk culture of the region. Known for its bold colours, mirror-work embellishments, and distinctive draping style, the Lugadi is worn with great pride during festivals like Teej, Gangaur, and harvest celebrations. Our collection presents authentic pieces that honour this rich textile tradition.',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1600&q=80',
    color: '#8B1A1A',
    pageUrl: '/categories/haryanvi-lugadi',
    metaTitle: 'Haryanvi Lugadi Collection – Vastra Vilas',
    metaDescription:
      'Shop authentic Haryanvi Lugadi. Traditional Haryana drape for Teej, Gangaur, and regional festivals. Bold colours with mirror work and folk embellishments.',
    features: [
      'Authentic Haryanvi folk patterns',
      'Mirror work & traditional embellishments',
      'Perfect for Teej, Gangaur & regional festivals',
      'Bold, vibrant colour combinations',
    ],
  },
  {
    id: 'lehenga',
    slug: 'lehenga',
    name: 'Traditional Lehenga',
    pluralName: 'Traditional Lehengas',
    shortDescription: 'Exquisite lehengas combining heritage craftsmanship with elegant contemporary silhouettes.',
    description:
      'Our Traditional Lehenga collection brings together the finest fabrics and embellishment techniques from across Rajasthan. Each lehenga is designed to celebrate the grandeur of Indian occasions—from weddings and sangeet ceremonies to Navratri and regional festivals. With rich embroidery, vibrant colours, and graceful silhouettes, these pieces embody the essence of Indian feminine elegance.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1600&q=80',
    color: '#7B2D8B',
    pageUrl: '/categories/lehenga',
    metaTitle: 'Traditional Lehenga Collection – Vastra Vilas',
    metaDescription:
      'Shop traditional Rajasthani Lehengas for weddings, Navratri, and festivals. Rich embroidery, vibrant colours, and graceful silhouettes.',
    features: [
      'Rich embroidery and embellishments',
      'Vibrant Rajasthani colour palette',
      'Perfect for weddings & grand occasions',
      'Available in multiple sizes',
    ],
  },
  {
    id: 'rajasthani-saree',
    slug: 'rajasthani-saree',
    name: 'Rajasthani Saree',
    pluralName: 'Rajasthani Sarees',
    shortDescription: 'Timeless sarees representing the regal textile traditions of Rajasthan.',
    description:
      'Rajasthani Sarees are renowned worldwide for their exceptional craftsmanship, vivid colours, and intricate designs. From the delicate Kota Doria weaves to bold Bandhani prints and Bagru block prints, each saree tells the story of Rajasthan\'s rich artistic heritage. Our curated collection brings the finest of these traditions to you, perfect for every occasion from casual elegance to grand celebrations.',
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1600&q=80',
    color: '#C0392B',
    pageUrl: '/categories/rajasthani-saree',
    metaTitle: 'Rajasthani Saree Collection – Vastra Vilas',
    metaDescription:
      'Shop Rajasthani Sarees – Kota Doria, Bandhani, Bagru block prints. Authentic traditional sarees for weddings, festivals and everyday elegance.',
    features: [
      'Authentic Rajasthani weaves & prints',
      'Kota Doria, Bandhani & Bagru techniques',
      'Suitable for all occasions',
      'Rich heritage craftsmanship',
    ],
  },
];

export function getCategoryById(id: string): CategoryInfo | undefined {
  return categories.find(c => c.id === id);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return categories.find(c => c.slug === slug);
}
