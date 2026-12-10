// Fallback so WhatsApp never opens an empty chat when a deployment lacks the variable.
const DEFAULT_WA_MESSAGE =
  'Hello, I’m interested in booking a session with *ZeinMotion™*. Could you please share availability and pricing details?';

export const env = {
  whatsAppNumber: process.env.NEXT_PUBLIC_WHATSAPP || '',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || '',
  waMessage: process.env.NEXT_PUBLIC_WA_MESSAGE || DEFAULT_WA_MESSAGE,
  brandSEO: process.env.NEXT_PUBLIC_BRAND_SEO || '',
} as const;
