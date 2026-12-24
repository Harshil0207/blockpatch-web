import Link from 'next/link';
import { AndroidLogo } from '@phosphor-icons/react/dist/ssr';
import { FOOTER, GOOGLE_PLAY_URL, GUIDES, NAV_LINKS, SITE } from '@/content/site';
import { Reveal } from './Reveal';

const WORDMARK = [
  { letter: 'B', tile: 'bg-block-blue', lip: '#1f5fb8' },
  { letter: 'l', tile: 'bg-block-purple', lip: '#6a33c4' },
  { letter: 'o', tile: 'bg-block-orange', lip: '#b8561a' },
  { letter: 'c', tile: 'bg-block-green', lip: '#1f8f55' },
  { letter: 'k', tile: 'bg-block-yellow', lip: '#b8861a' },
  { letter: 'P', tile: 'bg-block-pink', lip: '#a63a7e' },
  { letter: 'a', tile: 'bg-block-cyan', lip: '#1a8aa0' },
  { letter: 't', tile: 'bg-block-red', lip: '#a3303d' },
  { letter: 'c', tile: 'bg-block-blue', lip: '#1f5fb8' },
  { letter: 'h', tile: 'bg-block-yellow', lip: '#b8861a' },
] as const;

/** The colour stripe along the top edge, one segment per block colour. */
const STRIPE = ['bg-block-blue', 'bg-block-purple', 'bg-block-orange', 'bg-block-green', 'bg-block-yellow', 'bg-block-pink', 'bg-block-cyan', 'bg-block-red'] as const;

const CELL_ROW =
  'group flex items-center justify-between gap-4 py-3 text-base font-semibold text-white transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-block-yellow focus-visible:text-block-yellow';

const CELL_ARROW =
  'inline-block text-subtle transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1';

/**
 * Footer as a game board. The wordmark is a full width row of letter tiles, and the links sit
 * in a three cell board with hairline dividers. Every link is real: page sections, the guides,
 * and the official site.
 */
export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-night">
      <div aria-hidden="true" className="grid h-2 grid-cols-8">
        {STRIPE.map(color => (
          <span key={color} className={color} />
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-20 pb-10">
        <Reveal>
          <Link href="/" aria-label={`${SITE.name}, home`} className="grid grid-cols-5 gap-2 sm:grid-cols-10 sm:gap-3">
            {WORDMARK.map((tile, index) => (
              <span
                key={index}
                style={{ ['--lip' as string]: tile.lip, animationDelay: `${index * 90}ms` }}
                className={`footer-tile flex aspect-square items-center justify-center rounded-xl text-2xl leading-none font-bold text-ink sm:text-4xl ${tile.tile}`}
              >
                {tile.letter}
              </span>
            ))}
          </Link>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border-2 border-edge bg-edge md:grid-cols-3">
          <nav aria-label="Footer" className="bg-night p-6 sm:p-8">
            <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-subtle uppercase">
              <span aria-hidden="true" className="size-2 rounded-full bg-block-pink" />
              Play
            </p>
            <ul className="mt-4 divide-y divide-edge">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className={CELL_ROW}>
                    {link.label}
                    <span aria-hidden="true" className={CELL_ARROW}>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Guides" className="bg-night p-6 sm:p-8">
            <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-subtle uppercase">
              <span aria-hidden="true" className="size-2 rounded-full bg-block-cyan" />
              Guides
            </p>
            <ul className="mt-4 divide-y divide-edge">
              {GUIDES.map(guide => (
                <li key={guide.slug}>
                  <Link href={`/${guide.slug}`} className={CELL_ROW}>
                    {guide.h1}
                    <span aria-hidden="true" className={CELL_ARROW}>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col bg-night p-6 sm:p-8">
            <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-subtle uppercase">
              <span aria-hidden="true" className="size-2 rounded-full bg-block-green" />
              Get the app
            </p>
            <p className="mt-4 text-pretty text-lg font-medium text-muted">{FOOTER.blurb}</p>
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex w-max items-center gap-3 self-start rounded-2xl bg-block-green px-4 py-3 text-sm font-bold text-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 focus-visible:-translate-y-0.5 active:translate-y-0.5"
            >
              <AndroidLogo aria-hidden="true" size={20} weight="fill" />
              Get it on Google Play
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {FOOTER.copyright}</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <Link href="/privacy" className="transition-colors duration-500 hover:text-white focus-visible:text-white">Privacy policy</Link>
            <Link href="/terms" className="transition-colors duration-500 hover:text-white focus-visible:text-white">Terms of use</Link>
            <Link href="/support" className="transition-colors duration-500 hover:text-white focus-visible:text-white">Support</Link>
            <Link href="/contact" className="transition-colors duration-500 hover:text-white focus-visible:text-white">Contact</Link>
          </nav>
          <Link
            href="/#top"
            className="inline-flex w-max items-center gap-2 rounded-xl bg-well px-3 py-2 font-bold text-white transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-edge"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
