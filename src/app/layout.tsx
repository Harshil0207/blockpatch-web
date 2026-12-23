import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Geist, Geist_Mono, Russo_One } from 'next/font/google';
import { SITE } from '@/content/site';
import { JsonLd } from '@/components/JsonLd';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'], display: 'swap' });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'], display: 'swap' });
const russo = Russo_One({ variable: '--font-russo', weight: '400', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: '%s | Blockpatch',
  },
  description: SITE.description,
  keywords: ['block puzzle', 'drag and drop puzzle', 'combo puzzle', 'daily puzzle', 'timed puzzle', 'Blockpatch'],
  applicationName: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: SITE.locale,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE.ogImageAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: ['/opengraph-image'],
  },
};

export const viewport: Viewport = {
  themeColor: '#07061a',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${russo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ink text-white">
        <a
          href="#main"
          className="sr-only rounded-full bg-white px-3 py-2 text-sm font-semibold text-black focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60]"
        >
          Skip to content
        </a>
        {children}
        <JsonLd />
      </body>
    </html>
  );
}
