'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useId, useState } from 'react';
import { FAQ } from '@/content/site';

const EASE = [0.32, 0.72, 0, 1] as const;

/**
 * FAQ as an accordion. Each question is a disclosure button with aria-expanded and aria-controls.
 * The answer height animates open and closed, and the answers stay in the HTML so search engines
 * index them even while they are closed. Motion is reduced for users who prefer less of it.
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="slant-both -mt-12 bg-block-cyan px-6 pt-36 pb-32 text-ink sm:-mt-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-bold tracking-wide uppercase">FAQ</p>
          <h2 id="faq-heading" className="mt-4 max-w-[560px] text-balance text-5xl leading-none font-bold tracking-tight sm:text-6xl">
            Questions players ask
          </h2>
          <p className="mt-6 max-w-[420px] text-pretty text-base font-medium text-ink/80">
            Tap a question to open its answer.
          </p>
        </div>

        <ul className="flex flex-col">
          {FAQ.map((item, index) => (
            <FaqItem key={item.question} index={index} question={item.question} answer={item.answer} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function FaqItem({ index, question, answer }: { index: number; question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduced = useReducedMotion();
  const number = String(index + 1).padStart(2, '0');

  return (
    <motion.li
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, delay: reduced ? 0 : index * 0.06, ease: EASE }}
      className="border-b-2 border-ink first:border-t-2"
    >
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen(value => !value)}
          className="group flex w-full items-center gap-4 rounded-xl py-6 text-left text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <span className="w-8 shrink-0 font-display text-sm tabular-nums text-ink/70">{number}</span>
          <span className="flex-1 text-lg leading-7 font-bold transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1">
            {question}
          </span>
          <span
            aria-hidden="true"
            className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              open ? 'bg-ink text-block-cyan' : 'bg-block-yellow text-ink'
            } group-active:translate-y-px`}
          >
            <span className="absolute h-0.5 w-4 rounded-full bg-current" />
            <motion.span
              className="absolute h-4 w-0.5 rounded-full bg-current"
              animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1 }}
              transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
            />
          </span>
        </button>
      </h3>

      <motion.div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
        className="overflow-hidden"
      >
        <p className="pr-12 pb-6 pl-12 text-pretty text-base font-medium">{answer}</p>
      </motion.div>
    </motion.li>
  );
}
