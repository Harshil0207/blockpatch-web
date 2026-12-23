import type { Metadata } from 'next';
import { BrandMark } from '@/components/BrandMark';
import { LinkButton } from '@/components/LinkButton';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you asked for does not exist.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-svh max-w-6xl flex-col items-start justify-center gap-8 px-6 py-24">
      <BrandMark className="h-12 w-12" />
      <p className="font-mono text-sm text-muted tabular-nums">404</p>
      <h1 className="max-w-[680px] text-balance text-5xl leading-none font-semibold tracking-tight sm:text-6xl">
        This block is not on the board.
      </h1>
      <p className="max-w-[680px] text-pretty text-lg text-muted">
        The page you asked for does not exist or has moved. Head back to the start and find the mode you want to play.
      </p>
      <LinkButton href="/" label="Back to Blockpatch" />
    </main>
  );
}
