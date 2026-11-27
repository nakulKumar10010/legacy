// ============================================================
// WHATSAPP UTILITY
// Vastra Vilas - Indian Ethnic Wear
// Generates WhatsApp order enquiry messages
// ============================================================

import { siteConfig } from '../data/siteConfig';

interface OrderProduct {
  name: string;
  sku: string;
  variation?: string;
  quantity: number;
  price: number;
}

interface CustomerDetails {
  name: string;
  mobile: string;
  pincode: string;
  city?: string;
  state?: string;
  address?: string;
  notes?: string;
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function generateOrderMessage(
  customer: CustomerDetails,
  products: OrderProduct[]
): string {
  const lines: string[] = [];

  lines.push('🛍️ *CUSTOMER ORDER ENQUIRY*');
  lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━');
  lines.push('');
  lines.push('*CUSTOMER DETAILS*');
  lines.push(`👤 Name: ${customer.name}`);
  lines.push(`📱 Mobile: ${customer.mobile}`);
  lines.push(`📍 Pincode: ${customer.pincode}`);
  if (customer.city) lines.push(`🏙️ City: ${customer.city}`);
  if (customer.state) lines.push(`🗺️ State: ${customer.state}`);
  if (customer.address) lines.push(`🏠 Address: ${customer.address}`);
  lines.push('');
  lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━');
  lines.push('*PRODUCT DETAILS*');
  lines.push('');

  let total = 0;

  products.forEach((product, index) => {
    const subtotal = product.price * product.quantity;
    total += subtotal;

    lines.push(`*Product ${index + 1}:*`);
    lines.push(`📦 Name: ${product.name}`);
    lines.push(`🏷️ SKU: ${product.sku}`);
    if (product.variation) lines.push(`🎨 Variation: ${product.variation}`);
    lines.push(`🔢 Quantity: ${product.quantity}`);
    lines.push(`💰 Unit Price: ${formatCurrency(product.price)}`);
    lines.push(`💵 Subtotal: ${formatCurrency(subtotal)}`);
    lines.push('');
  });

  lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━');
  lines.push(`*TOTAL PRODUCT VALUE: ${formatCurrency(total)}*`);
  lines.push('_(Delivery charges to be confirmed separately)_');
  lines.push('');

  if (customer.notes) {
    lines.push('📝 *Additional Notes:*');
    lines.push(customer.notes);
    lines.push('');
  }

  lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━');
  lines.push('Please confirm:');
  lines.push('✅ Product availability');
  lines.push('🚚 Delivery charges & timeline');
  lines.push('💳 Payment details');

  return lines.join('\n');
}

export function generateWhatsAppURL(message: string, phoneNumber?: string): string {
  const number = phoneNumber || siteConfig.whatsappNumber;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}

export function generateProductEnquiryMessage(
  productName: string,
  sku: string,
  variation?: string,
  customMessage?: string
): string {
  const lines: string[] = [];

  lines.push('🛍️ *PRODUCT ENQUIRY*');
  lines.push('');
  lines.push(`I am interested in:`);
  lines.push(`📦 *${productName}*`);
  lines.push(`🏷️ SKU: ${sku}`);
  if (variation) lines.push(`🎨 Variation: ${variation}`);
  lines.push('');
  if (customMessage) {
    lines.push(`📝 Message: ${customMessage}`);
    lines.push('');
  }
  lines.push('Please share availability, pricing and delivery details.');

  return lines.join('\n');
}

export function openWhatsApp(message: string, phoneNumber?: string): void {
  const url = generateWhatsAppURL(message, phoneNumber);
  window.open(url, '_blank', 'noopener,noreferrer');
}
