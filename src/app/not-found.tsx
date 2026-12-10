import type { Metadata } from 'next';

import { ComingSoon } from '@/components/ui/coming-soon';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

// Old links (e.g. /testimonials) land here: still a 404, but with the WhatsApp button.
export default function NotFound() {
  return <ComingSoon eyebrow='This page is no longer available' />;
}
