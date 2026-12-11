import type { Metadata, Viewport } from 'next';

import { fraunces, inter } from '@/fonts';
import mainMetadata from '@/metadata/main';

import './globals.css';

export const metadata: Metadata = mainMetadata;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${inter.variable} ${fraunces.variable}`}
    >
      <body className='min-h-dvh bg-bg font-sans text-ink antialiased'>
        {children}
      </body>
    </html>
  );
}
