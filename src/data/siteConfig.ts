// ============================================================
// SITE CONFIGURATION
// Vastra Vilas - Indian Ethnic Wear
//
// HOW TO UPDATE:
// 1. Replace BRAND_NAME with your actual brand name
// 2. Replace WHATSAPP_NUMBER with your WhatsApp number (with country code, no +)
// 3. Update contact details, social links, and other info as needed
// ============================================================

export const siteConfig = {
  // ── Brand Identity ───────────────────────────────────────
  brandName: 'Vastra Vilas',           // ← REPLACE with your brand name
  brandTagline: 'Tradition Woven Into Every Thread',
  brandDescription:
    'Authentic Rajasthani and Haryanvi traditional ethnic clothing, celebrating India\'s rich textile heritage.',

  // ── Contact & WhatsApp ───────────────────────────────────
  whatsappNumber: '919999999999',      // ← REPLACE: country code + number, no "+" or spaces
  phone: '+91 99999 99999',            // ← REPLACE with your actual phone number
  email: 'hello@vastravilas.in',       // ← REPLACE with your email
  address: {
    line1: 'Your Shop Address',        // ← REPLACE
    line2: 'City, State, PIN',         // ← REPLACE
    city: 'Jaipur',                    // ← REPLACE
    state: 'Rajasthan',                // ← REPLACE
    pincode: '302001',                 // ← REPLACE
  },

  // ── Business Hours ───────────────────────────────────────
  businessHours: {
    weekdays: 'Monday – Saturday: 10:00 AM – 7:00 PM',
    sunday: 'Sunday: 11:00 AM – 5:00 PM',
    note: 'WhatsApp enquiries accepted anytime',
  },

  // ── Social Media ─────────────────────────────────────────
  social: {
    instagram: 'https://instagram.com/vastravilas', // ← REPLACE
    facebook: 'https://facebook.com/vastravilas',   // ← REPLACE
    youtube: '',                                      // ← REPLACE or leave empty
    pinterest: '',                                    // ← REPLACE or leave empty
  },

  // ── Currency & Locale ────────────────────────────────────
  currency: 'INR',
  currencySymbol: '₹',
  locale: 'en-IN',
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'hi'],    // hi support coming soon

  // ── URLs ─────────────────────────────────────────────────
  siteUrl: 'https://vastravilas.in',   // ← REPLACE with your domain
  siteName: 'Vastra Vilas',

  // ── SEO Defaults ─────────────────────────────────────────
  defaultMetaTitle: 'Vastra Vilas – Authentic Indian Ethnic Wear',
  defaultMetaDescription:
    'Shop authentic Rajasthani Piliya Sarees, Haryanvi Lugadi, Traditional Lehengas and Rajasthani Sarees. Premium Indian ethnic clothing with WhatsApp ordering.',
  defaultOgImage: '/images/banners/og-default.jpg',

  // ── Shipping & Policy ────────────────────────────────────
  freeShippingAbove: 1999,  // ₹ threshold for free shipping
  estimatedDelivery: '5–10 business days',

  // ── Announcement Bar Messages ────────────────────────────
  announcements: [
    '🌸 New Collection: Rajasthani Piliya Sarees Now Available',
    '📦 Pan-India Delivery | Order via WhatsApp',
    '✨ Authentic Traditional Wear | Handpicked Collections',
    '📱 WhatsApp us for custom enquiries & bulk orders',
  ],
};

export type SiteConfig = typeof siteConfig;
