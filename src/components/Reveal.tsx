'use client';

import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  /** Delay in ms, used to stagger siblings. */
  delay?: number;
  className?: string;
}

/**
 * Fades an element up, out of blur, once it enters the viewport.
 * Uses IntersectionObserver only: no scroll listeners. Reduced motion shows content at once.
 */
export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);
  const reduced = useReducedMotion();
  const shown = entered || reduced === true;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown ? `${delay}ms` : undefined }}
      className={`transition-[opacity,transform,filter] duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
        shown ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-16 opacity-0 blur-md'
      } ${className}`}
    >
      {children}
    </div>
  );
}
