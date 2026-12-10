import type { Metadata } from 'next';

import { env } from '@/config/env';

export const siteUrl = env.siteUrl || 'https://zeinmotion.vercel.app';

const prodUrl = new URL(siteUrl);

// While the new website is prepared, publish only reviewed copy: the client's
// own bio line ("Premium Massage At Home") and the coming-soon notice.
const SEO_TITLE = `${env.brandSEO} | Premium Massage at Home in Abu Dhabi`;
const SEO_DESCRIPTION = `Our new website is coming soon. In the meantime, book your ${env.brandSEO} massage at home in Abu Dhabi on WhatsApp.`;
const SHARE_IMAGE = {
  url: '/icon-512.png',
  width: 512,
  height: 512,
  alt: `${env.brandSEO} logo`,
};

export const mainMetadata: Metadata = {
  metadataBase: prodUrl,
  title: {
    default: SEO_TITLE,
    template: `%s | ${env.brandSEO}`,
  },
  description: SEO_DESCRIPTION,
  applicationName: env.brandSEO,

  authors: [{ name: env.brandSEO, url: siteUrl }],
  creator: 'Edier Hernandez',
  publisher: env.brandSEO,

  // A temporary placeholder should stay indexable (status 200), so the site
  // keeps its place in search until the new one replaces it.
  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: 'website',
    locale: 'en_AE',
    siteName: env.brandSEO,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: prodUrl,
    images: [SHARE_IMAGE],
  },

  twitter: {
    card: 'summary',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },

  alternates: {
    canonical: prodUrl,
  },

  icons: {
    icon: [
      { url: '/favicon_16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon_32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon_48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon_64x64.png', sizes: '64x64', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: ['/favicon_32x32.png'],
  },
};

export default mainMetadata;
