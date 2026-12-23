'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { HOW_IT_WORKS } from '@/content/site';

const TILE_COLORS = ['bg-block-blue text-ink', 'bg-block-purple text-ink', 'bg-block-green text-ink'] as const;
const TILE_LIPS = ['#1f5fb8', '#6a33c4', '#1f8f55'] as const;

/**
 * Three chunky tiles, one per move. Each tile tilts and lifts on hover, and springs back when
 * the pointer leaves. Under reduced motion the tiles stay still.
 */
export function HowItWorks() {
  const reduced = useReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="slant-both -mt-12 bg-block-orange px-6 pt-36 pb-32 text-ink sm:-mt-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold tracking-wide uppercase">How it works</p>
        <h2 id="how-heading" className="mt-4 max-w-[680px] text-balance text-5xl leading-none font-bold tracking-tight sm:text-6xl">
          Three moves, then the next clear
        </h2>

        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((step, index) => (
            <motion.li
              key={step.title}
              whileHover={reduced ? undefined : { rotate: index === 1 ? 0 : index === 0 ? -2 : 2, y: -10 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className={`flex flex-col rounded-3xl p-8 ${TILE_COLORS[index]}`}
              style={{ boxShadow: `0 10px 0 0 ${TILE_LIPS[index]}` }}
            >
              <span className="font-mono text-6xl leading-none font-bold tabular-nums">0{index + 1}</span>
              <h3 className="mt-10 text-2xl leading-8 font-bold tracking-tight">{step.title}</h3>
              <p className="mt-4 text-pretty text-base font-medium">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
