import { TRUST } from '@/content/site';
import { Reveal } from '@/components/Reveal';

const ACCENTS = ['text-block-blue', 'text-block-green', 'text-block-pink'] as const;

/** Three trust points in a plain three column row with colored numerals. Not cards: the page already has enough boxes. */
export function Trust() {
  return (
    <section aria-labelledby="trust-heading" className="mx-auto max-w-6xl px-6 pt-24 pb-32">
      <Reveal>
        <h2 id="trust-heading" className="max-w-[640px] text-balance text-4xl leading-10 font-bold tracking-tight sm:text-5xl sm:leading-none">
          {TRUST.heading}
        </h2>
      </Reveal>
      <ol className="mt-16 grid gap-12 md:grid-cols-3">
        {TRUST.blocks.map((block, index) => (
          <Reveal key={block.title} delay={index * 100}>
            <li className="border-t-4 border-edge pt-6">
              <span className={`font-mono text-4xl font-bold tabular-nums ${ACCENTS[index]}`}>0{index + 1}</span>
              <h3 className="mt-6 text-xl leading-7 font-bold tracking-tight">{block.title}</h3>
              <p className="mt-3 text-pretty text-base text-muted">{block.body}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
