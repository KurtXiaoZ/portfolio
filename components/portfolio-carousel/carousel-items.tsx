import Image from 'next/image';

import type { ImageVerticalCarouselItem } from '@/components/image-vertical-carousel/image-vertical-carousel';

export const implementedCaseStudySlugs = [
  'atomic-events',
  'bnpl-platform',
  'checkout-latency-reduction',
  'developer-toolbar',
  'feature-flag-system',
] as const;

export const carouselItems = [
  {
    id: 'checkout-latency-reduction',
    label: 'Reducing checkout latency across the stack',
    card: {
      href: '/work/checkout-latency-reduction',
      ...createThumbnailCovers('checkout-latency-reduction', true),
      imageAlt: 'Illustrated checkout moving from the shopping cart to payment',
      tags: ['PayPal', 'Performance'],
      title: 'Reducing checkout latency across the stack',
    },
  },
  {
    id: 'feature-flag-system',
    label: 'Feature Flag Platform',
    card: {
      href: '/work/feature-flag-system',
      ...createThumbnailCovers('feature-flag-system'),
      imageAlt:
        'A feature flag branches into Control and Compact checkout treatments',
      tags: ['Platform', 'Experimentation'],
      title: 'Feature Flag Platform',
    },
  },
  {
    id: 'developer-toolbar',
    label: 'A developer toolkit, built into checkout',
    card: {
      href: '/work/developer-toolbar',
      ...createThumbnailCovers('developer-toolbar'),
      imageAlt: 'The developer toolbar and its checkout debugging panels',
      tags: ['Developer experience', 'Tooling'],
      title: 'A developer toolkit, built into checkout',
    },
  },
  {
    id: 'atomic-events',
    label: 'Standardizing interaction telemetry at scale',
    card: {
      href: '/work/atomic-events',
      ...createThumbnailCovers('atomic-events'),
      imageAlt:
        'Click, navigation, and render events flowing through a shared state machine',
      tags: ['TypeScript', 'Observability'],
      title: 'Standardizing interaction telemetry at scale',
    },
  },
  {
    id: 'bnpl-platform',
    label: 'Building an embedded platform for BNPL products',
    card: {
      href: '/work/bnpl-platform',
      ...createThumbnailCovers('bnpl-platform'),
      imageAlt:
        'A Pay Later application opening inside an illustrated checkout',
      tags: ['Platform', 'Fintech'],
      title: 'Building an embedded platform for BNPL products',
    },
  },
] satisfies readonly ImageVerticalCarouselItem[];

function createThumbnailCovers(
  slug: (typeof implementedCaseStudySlugs)[number],
  preload = false,
) {
  const poster = `/images/case-studies/thumbnails/${slug}.png`;
  const video = `/videos/case-studies/thumbnails/${slug}.mp4`;

  return {
    cover: (
      <div className="relative overflow-hidden">
        <Image
          alt=""
          className="object-contain"
          fill
          preload={preload}
          sizes="445px"
          src={poster}
        />
        <video
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-contain motion-reduce:hidden"
          loop
          muted
          playsInline
          poster={poster}
          preload="metadata"
          src={video}
        />
      </div>
    ),
    compactCover: (
      <Image
        alt=""
        className="object-contain"
        fill
        sizes="320px"
        src={poster}
      />
    ),
  };
}
