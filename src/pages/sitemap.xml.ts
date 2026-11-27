// src/pages/sitemap.xml.ts – Dynamic XML Sitemap
import type { APIRoute } from 'astro';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { siteConfig } from '../data/siteConfig';

export const GET: APIRoute = async () => {
  const staticPages = [
    '',
    '/shop',
    '/cart',
    '/wishlist',
    '/about',
    '/contact',
    '/faq',
    '/shipping-policy',
    '/return-policy',
    '/privacy',
    '/terms',
  ];

  const categoryPages = categories.map(c => `/categories/${c.slug}`);
  const productPages = products.map(p => `/products/${p.slug}`);

  const allUrls = [...staticPages, ...categoryPages, ...productPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    url => `  <url>
    <loc>${siteConfig.siteUrl}${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${url.startsWith('/products') ? 'weekly' : 'daily'}</changefreq>
    <priority>${url === '' ? '1.0' : url.startsWith('/categories') ? '0.8' : '0.6'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
