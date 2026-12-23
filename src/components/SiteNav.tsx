'use client';

import Link from 'next/link';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { NAV_LINKS, SITE } from '@/content/site';
import { BrandMark } from './BrandMark';

const FLUID = [0.32, 0.72, 0, 1] as const;

/**
 * Floating glass pill on desktop. On smaller screens it becomes a full screen overlay:
 * the two hamburger lines rotate into an X and the links rise in one after another.
 */
export function SiteNav() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className="pointer-events-auto relative z-50 mx-auto mt-6 flex w-max items-center gap-1 rounded-full border border-edge bg-panel p-2 pl-3 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
      >
        <Link href="/" onClick={close} className="flex items-center gap-2 rounded-full pr-2 text-sm font-semibold text-white">
          <BrandMark className="h-5 w-5" />
          <span>{SITE.name}</span>
        </Link>

        <ul className="hidden items-center md:flex">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-semibold text-muted transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-well hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen(value => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="relative ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-well transition-[transform,background-color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] md:hidden"
        >
          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-4 rounded-full bg-white transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              open ? 'rotate-45' : '-translate-y-1'
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-4 rounded-full bg-white transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              open ? '-rotate-45' : 'translate-y-1'
            }`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.7, ease: FLUID }}
            className="pointer-events-auto fixed inset-0 z-40 flex flex-col items-center justify-center bg-ink/90 px-6 backdrop-blur-3xl md:hidden"
          >
            <ul className="flex flex-col items-center gap-2">
              {NAV_LINKS.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={reduced ? false : { opacity: 0, y: 48 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : 0.8, ease: FLUID, delay: reduced ? 0 : 0.1 + index * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={close}
                    className="block rounded-full px-3 py-2 text-3xl font-semibold tracking-tight text-white"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
