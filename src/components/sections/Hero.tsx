'use client';

import { useGSAP } from '@gsap/react';
import { AndroidLogo } from '@phosphor-icons/react/dist/ssr';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { GOOGLE_PLAY_URL, HERO } from '@/content/site';
import { HeroBoard } from '@/components/hero/HeroBoard';
import { LinkButton } from '@/components/LinkButton';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STICKERS = [
  { label: 'Daily puzzle', tone: 'bg-block-orange text-ink', tilt: '-rotate-3' },
  { label: 'Two minute timed run', tone: 'bg-block-green text-ink', tilt: 'rotate-2' },
  { label: 'Boards up to 10 by 10', tone: 'bg-block-cyan text-ink', tilt: '-rotate-1' },
] as const;

const EASE = 'cubic-bezier(0.32,0.72,0,1)';

/**
 * Hero: a headline that rises line by line, a board that drops in with a turn, chips that
 * bounce into place, and a scroll parallax where the board moves faster than the copy.
 * Every animation is set up only when the visitor allows motion. Otherwise the hero shows
 * its final layout with no movement.
 */
export function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro
          .from('[data-hero="eyebrow"]', { y: -12, opacity: 0, duration: 0.6 })
          .from('[data-hero="line"]', { yPercent: 110, duration: 1, stagger: 0.12, ease: 'power4.out' }, '-=0.25')
          .from('[data-hero="copy"]', { y: 24, opacity: 0, duration: 0.8 }, '-=0.6')
          .from('[data-hero="ctas"] > a', { y: 24, opacity: 0, duration: 0.7, stagger: 0.08 }, '-=0.6')
          .from(
            '[data-hero="chips"] > li',
            { scale: 0.6, rotate: -12, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'back.out(2)' },
            '-=0.4',
          )
          .from('[data-hero="board"]', { scale: 0.86, rotate: -5, opacity: 0, duration: 1.3, ease: 'power3.out' }, 0.25)
          .from('[data-hero="shadow"]', { scaleX: 0.5, opacity: 0, duration: 1 }, 0.6);

        // Scroll parallax: the board moves faster than the copy, which drifts the other way.
        const trigger = { trigger: scope.current, start: 'top top', end: 'bottom top', scrub: 0.6 };
        gsap.to('[data-hero="board"]', { yPercent: -18, ease: 'none', scrollTrigger: trigger });
        gsap.to('[data-hero="copy-block"]', { y: 60, ease: 'none', scrollTrigger: trigger });
        gsap.to('[data-hero="glow"]', { yPercent: 25, ease: 'none', scrollTrigger: trigger });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section
      id="top"
      ref={scope}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-ink"
    >
      {/* Ambient color fields: slow, blurred, purely decorative. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="aurora absolute -top-40 -left-32 h-[560px] w-[560px] rounded-full bg-block-purple/45 blur-[120px]" />
        <span className="aurora absolute top-1/4 -right-40 h-[480px] w-[480px] rounded-full bg-block-pink/35 blur-[120px] [animation-delay:-6s]" />
        <span className="aurora absolute bottom-0 left-1/4 h-[380px] w-[380px] rounded-full bg-block-blue/35 blur-[110px] [animation-delay:-12s]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-24 pb-24 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div data-hero="copy-block">
          <p
            data-hero="eyebrow"
            className="inline-flex items-center gap-2 rounded-full bg-well px-3 py-2 text-sm font-semibold text-white"
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-block-green" />
            {HERO.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-8 max-w-[680px] text-balance text-5xl leading-none font-bold tracking-tight"
          >
            <span className="sr-only">Blockpatch, a block puzzle game. </span>
            <span className="-my-1 block overflow-hidden py-1">
              <span data-hero="line" className="block">
                Clear the grid.
              </span>
            </span>
            <span className="-my-1 block overflow-hidden py-1">
              <span data-hero="line" className="block text-block-yellow">
                Chain the combo.
              </span>
            </span>
          </h1>

          <p data-hero="copy" className="mt-6 max-w-[620px] text-pretty text-lg text-muted">
            {HERO.subheadline}
          </p>

          <div data-hero="ctas" className="mt-8 flex flex-wrap items-center gap-4">
            <LinkButton href={HERO.primaryCta.href} label={HERO.primaryCta.label} tone="yellow" />
            <LinkButton href={HERO.secondaryCta.href} label={HERO.secondaryCta.label} tone="cyan" />
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ ['--lip' as string]: '#1f8f55' }}
              className="btn-chunky group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-block-green px-3 py-2 text-base font-bold text-ink hover:bg-[#5be59a]"
            >
              <AndroidLogo aria-hidden="true" size={20} weight="fill" />
              <span className="relative">Get it on Google Play</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <ul data-hero="chips" className="mt-10 flex flex-wrap gap-3" aria-label="Highlights">
            {STICKERS.map(sticker => (
              <li
                key={sticker.label}
                className={`rounded-xl px-3 py-2 text-sm font-bold transition-transform duration-500 hover:-translate-y-1 hover:rotate-0 ${sticker.tone} ${sticker.tilt}`}
                style={{ transitionTimingFunction: EASE }}
              >
                {sticker.label}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[620px] text-pretty text-sm text-subtle">{HERO.proof}</p>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          {/* Light pooled behind the board, and a soft shadow under it so it sits on a surface. */}
          <div aria-hidden="true" data-hero="glow" className="pointer-events-none absolute inset-0 -z-10 grid place-items-center">
            <span className="aurora block h-[80%] w-[80%] rounded-full bg-block-purple/40 blur-[100px]" />
          </div>
          <span
            aria-hidden="true"
            data-hero="shadow"
            className="pointer-events-none absolute bottom-4 left-1/2 h-8 w-3/5 -translate-x-1/2 rounded-full bg-ink blur-xl"
          />
          <div data-hero="board" className="relative w-full">
            <HeroBoard />
          </div>
        </div>
      </div>
    </section>
  );
}
