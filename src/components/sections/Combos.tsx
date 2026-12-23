'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { BLOCK_COLOR_HEX, COMBO_FACTS, COMBO_STEPS, LINE_BONUS } from '@/content/site';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The multiplier counts up as the section scrolls and each combo step fills its bar in turn.
 * The markup already shows the final state, so reduced motion and no-JS visitors read the
 * complete scoring table.
 */
export function Combos() {
  const root = useRef<HTMLElement>(null);
  const counter = useRef<HTMLParagraphElement>(null);
  const bars = useRef<Array<HTMLSpanElement | null>>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current || !counter.current) return;
        const state = { value: 1 };
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top 65%', end: 'bottom 55%', scrub: true },
        });
        timeline.fromTo(state, { value: 1 }, {
          value: 4,
          ease: 'none',
          onUpdate: () => {
            if (counter.current) counter.current.textContent = `×${Math.round(state.value)}`;
          },
        }, 0);
        bars.current.forEach((bar, index) => {
          if (!bar) return;
          timeline.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 0.25 }, index * 0.25);
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="combos"
      aria-labelledby="combos-heading"
      className="slant-both -mt-12 bg-block-purple px-6 pt-36 pb-32 text-ink sm:-mt-16"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <p className="text-sm font-bold tracking-wide uppercase">Combos</p>
          <h2 id="combos-heading" className="mt-4 max-w-[640px] text-balance text-5xl leading-none font-bold tracking-tight sm:text-6xl">
            Every clear raises the multiplier
          </h2>
          <p className="mt-6 max-w-[620px] text-pretty text-lg font-medium">
            A combo starts with your first line clear. Each following placement that clears lines adds to it, and your multiplier follows the combo up to ×{COMBO_FACTS.maxMultiplier}. One placement with no clear ends the streak.
          </p>

          <div className="mt-10 rounded-3xl border-2 border-ink bg-ink p-6 text-white">
            <p className="text-lg font-bold">How one placement scores</p>
            <p className="mt-2 text-pretty text-base text-muted">
              Every block cell you place is worth {COMBO_FACTS.cellPoints} point. Clearing lines adds a line bonus, which the multiplier then scales.
            </p>
            <dl className="mt-6 divide-y divide-edge">
              {LINE_BONUS.map(row => (
                <div key={row.lines} className="flex items-center justify-between py-3">
                  <dt className="text-base text-muted">{row.lines} cleared at once</dt>
                  <dd className="font-mono text-base font-bold tabular-nums">{row.bonus} bonus</dd>
                </div>
              ))}
              <div className="flex items-center justify-between py-3">
                <dt className="text-base text-muted">Each line beyond three</dt>
                <dd className="font-mono text-base font-bold tabular-nums">+{COMBO_FACTS.extraLineBonus} bonus</dd>
              </div>
            </dl>
            <p className="mt-6 text-pretty text-base text-muted">
              Worked example: a two line clear on a combo of two makes the combo four, so the multiplier is ×4. The bonus is 30 × 4 = 120 points, on top of the cells you placed.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-3xl bg-ink p-8 text-white lg:p-12">
          <p className="text-sm font-bold tracking-wide text-muted uppercase">Multiplier</p>
          <p ref={counter} aria-live="off" className="mt-2 font-mono text-8xl leading-none font-bold tabular-nums sm:text-9xl">
            ×4
          </p>
          <ol className="mt-10 flex flex-col gap-6">
            {COMBO_STEPS.map((step, index) => (
              <li key={step.move}>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 text-lg font-bold">
                    <span aria-hidden="true" className="inline-block h-3.5 w-3.5 rounded-full" style={{ backgroundColor: BLOCK_COLOR_HEX[step.color] }} />
                    {step.move}
                  </span>
                  <span className="font-mono text-lg font-bold tabular-nums">
                    combo {step.combo} / ×{step.multiplier}
                  </span>
                </div>
                <div aria-hidden="true" className="mt-3 h-3 overflow-hidden rounded-full bg-well">
                  <span
                    ref={el => {
                      bars.current[index] = el;
                    }}
                    className="block h-full origin-left rounded-full"
                    style={{ width: `${(step.multiplier / 4) * 100}%`, backgroundColor: BLOCK_COLOR_HEX[step.color] }}
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
