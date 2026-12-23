'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { BLOCK_COLOR_HEX, MODES } from '@/content/site';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ModesCanvas = dynamic(() => import('@/components/modes/ModesCanvas'), { ssr: false });

/**
 * Four modes as full screen color worlds. The section pins while the visitor scrolls, the
 * panels slide sideways, and one 3D object morphs to match the panel in front. Reduced motion
 * skips the pin and the sideways travel: the panels stack as plain sections.
 */
export function Modes() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const redraw = useRef<(() => void) | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const rail = track.current;
        if (!rail || !pin.current) return;
        const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth);
        gsap.to(rail, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin.current,
            pin: true,
            scrub: 0.6,
            start: 'top top',
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            onUpdate: self => {
              progress.current = self.progress * (MODES.length - 1);
              redraw.current?.();
            },
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="modes" aria-labelledby="modes-heading" className="relative">
      <h2 id="modes-heading" className="sr-only">
        Four ways to play one board
      </h2>
      <div ref={pin} className="relative h-svh overflow-hidden motion-reduce:h-auto motion-reduce:overflow-visible">
        <div ref={track} className="flex h-full w-max motion-reduce:h-auto motion-reduce:w-full motion-reduce:flex-col">
          {MODES.map((mode, index) => (
            <article
              key={mode.key}
              data-mode
              style={{ backgroundColor: BLOCK_COLOR_HEX[mode.color] }}
              className="relative flex h-full w-screen shrink-0 items-end text-ink lg:items-center motion-reduce:h-auto motion-reduce:w-full motion-reduce:py-24"
            >
              <div className="w-full px-6 pt-[46svh] pb-16 lg:ml-auto lg:w-1/2 lg:px-16 lg:pt-0 lg:pb-0 motion-reduce:pt-0">
                <p className="font-mono text-sm font-bold tabular-nums">
                  0{index + 1} / 0{MODES.length}
                </p>
                <h3 className="mt-4 text-6xl leading-none font-bold tracking-tight sm:text-8xl">{mode.name}</h3>
                <p className="mt-6 text-2xl font-bold">{mode.tag}</p>
                <p className="mt-4 max-w-[520px] text-pretty text-lg font-medium">{mode.body}</p>
                <p className="mt-8 inline-block rounded-xl bg-ink px-3 py-2 text-sm font-bold text-white">{mode.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="absolute inset-x-0 top-0 h-[46svh] motion-reduce:hidden lg:inset-y-0 lg:right-1/2 lg:h-auto lg:left-0">
          <ModesCanvas progress={progress} onRedrawReady={fn => (redraw.current = fn)} />
        </div>
      </div>
    </section>
  );
}
