import Image from 'next/image';

import { WhatsAppButton } from '@/components/common/whatsapp-btn';
import { env } from '@/config/env';

type ComingSoonProps = {
  /** Short line above the headline. */
  eyebrow?: string;
};

/**
 * Placeholder shown while the client prepares the new website: the logo, one
 * line of copy and the WhatsApp booking button, nothing else.
 */
export function ComingSoon({
  eyebrow = 'Premium massage at home in Abu Dhabi',
}: ComingSoonProps) {
  return (
    <main className='relative isolate grid min-h-dvh place-items-center overflow-hidden px-6 py-16'>
      <div
        aria-hidden
        className='absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_50%_-10%,color-mix(in_oklab,var(--brand-2)_45%,transparent),transparent_70%)]'
      />

      <div className='mx-auto max-w-xl text-center'>
        <Image
          src='/zeinmotiontm2.webp'
          alt={`${env.brandSEO} Premium Massage logo`}
          width={500}
          height={500}
          priority
          sizes='13rem'
          className='mx-auto size-44 object-contain sm:size-52'
        />

        <p className='mt-8 text-sm font-semibold tracking-[0.18em] text-balance text-brand-700 uppercase'>
          {eyebrow}
        </p>
        <h1 className='mt-3 text-4xl leading-tight font-bold text-balance sm:text-5xl'>
          Our new website is coming soon
        </h1>
        <p className='mt-4 text-lg leading-8 text-gray-600'>
          In the meantime, book your session on WhatsApp.
        </p>

        <WhatsAppButton
          label='Book on WhatsApp'
          size='large'
          classList='mt-8'
        />
      </div>
    </main>
  );
}
