import { TAGLINE } from '@/content/site';
import { WordReveal } from '@/components/WordReveal';

export function Tagline() {
  return (
    <section aria-label="Core idea" className="mx-auto max-w-6xl px-6 py-24">
      <WordReveal
        text={TAGLINE}
        className="max-w-[680px] text-pretty text-4xl leading-none font-semibold tracking-tight sm:text-5xl lg:text-6xl"
      />
    </section>
  );
}
