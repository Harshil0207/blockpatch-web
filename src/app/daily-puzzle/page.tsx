import type { Metadata } from 'next';
import { GuidePage } from '@/components/GuidePage';
import { GUIDES } from '@/content/site';

const guide = GUIDES.find(item => item.slug === 'daily-puzzle')!;

export const metadata: Metadata = {
  title: { absolute: guide.title },
  description: guide.description,
  alternates: { canonical: `/${guide.slug}` },
  openGraph: {
    type: 'article',
    title: guide.title,
    description: guide.description,
    url: `/${guide.slug}`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: guide.title,
    description: guide.description,
    images: ['/opengraph-image'],
  },
};

export default function Page() {
  return <GuidePage slug={guide.slug} />;
}
