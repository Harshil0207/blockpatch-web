import { MARQUEE_WORDS } from '@/content/site';

const DOT_COLORS = ['bg-block-blue', 'bg-block-pink', 'bg-block-green', 'bg-block-purple', 'bg-block-red', 'bg-block-cyan'];

/**
 * A full-width band of game words that scrolls sideways. The list is rendered twice so the
 * loop lands exactly on its start. It is decorative and hidden from assistive tech; the same
 * words appear in the page text. Reduced motion stops the track.
 */
export function Marquee() {
  const run = (keyPrefix: string) =>
    MARQUEE_WORDS.map((word, index) => (
      <span key={`${keyPrefix}-${word}`} className="flex shrink-0 items-center gap-8 pr-8">
        <span className="text-4xl font-bold tracking-tight whitespace-nowrap sm:text-5xl">{word}</span>
        <span className={`h-4 w-4 shrink-0 rotate-45 rounded-sm ${DOT_COLORS[index % DOT_COLORS.length]}`} />
      </span>
    ));

  return (
    <div aria-hidden="true" className="slant-both -mt-12 overflow-hidden bg-block-yellow py-6 text-ink sm:-mt-16">
      <div className="marquee-tilt">
        <div className="marquee-track flex w-max">
          <div className="flex">{run('a')}</div>
          <div className="flex">{run('b')}</div>
        </div>
      </div>
    </div>
  );
}
