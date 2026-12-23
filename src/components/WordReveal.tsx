'use client';

import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface WordRevealProps {
  text: string;
  className?: string;
}

/**
 * Each word starts muted and turns full white one at a time as it crosses a trigger line
 * near the top of the viewport. One IntersectionObserver watches every word; there is no
 * scroll listener. Reduced motion shows the full text immediately.
 */
export function WordReveal({ text, className = '' }: WordRevealProps) {
  const words = text.split(' ');
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState<ReadonlySet<number>>(() => new Set());
  const reduced = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reduced) return;
    const spans = Array.from(container.querySelectorAll<HTMLSpanElement>('[data-word]'));
    const observer = new IntersectionObserver(
      entries => {
        const crossed = entries.filter(entry => entry.isIntersecting);
        if (crossed.length === 0) return;
        setLit(prev => {
          const next = new Set(prev);
          for (const entry of crossed) {
            next.add(Number((entry.target as HTMLElement).dataset.index));
            observer.unobserve(entry.target);
          }
          return next;
        });
      },
      // Only the top 40% of the viewport counts, so a word lights up when it crosses that line.
      { rootMargin: '0px 0px -60% 0px', threshold: 0 },
    );
    spans.forEach(span => observer.observe(span));
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((word, index) => {
        const isLit = reduced === true || lit.has(index);
        return (
          <span key={`${word}-${index}`} aria-hidden="true">
            <span
              data-word
              data-index={index}
              className={`inline-block transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isLit ? 'text-white' : 'text-white/30'
              }`}
            >
              {word}
            </span>
            {index < words.length - 1 ? ' ' : null}
          </span>
        );
      })}
    </p>
  );
}
