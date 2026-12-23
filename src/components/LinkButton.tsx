import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr';

type Tone = 'yellow' | 'pink' | 'cyan';

const TONES: Record<Tone, { face: string; lip: string }> = {
  yellow: { face: 'bg-block-yellow text-ink hover:bg-[#ffe27a]', lip: '#b8861a' },
  pink: { face: 'bg-block-pink text-ink hover:bg-[#ff7cc3]', lip: '#a63a7e' },
  cyan: { face: 'bg-block-cyan text-ink hover:bg-[#5ad6ee]', lip: '#1a8aa0' },
};

interface LinkButtonProps {
  href: string;
  label: string;
  tone?: Tone;
  className?: string;
}

/**
 * Chunky, toy-like call to action. The face lifts on hover, presses down on click, and the
 * arrow slides forward. Every state has a visible focus ring from globals.css.
 */
export function LinkButton({ href, label, tone = 'yellow', className = '' }: LinkButtonProps) {
  const { face, lip } = TONES[tone];
  return (
    <a
      href={href}
      style={{ ['--lip' as string]: lip }}
      className={`btn-chunky group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl px-3 py-2 text-base font-bold ${face} ${className}`}
    >
      {/* Light sweep across the face on hover and keyboard focus. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/50 transition-[left] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:left-full group-focus-visible:left-full"
      />
      <span className="relative">{label}</span>
      <ArrowRightIcon
        aria-hidden="true"
        size={18}
        weight="bold"
        className="transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1"
      />
    </a>
  );
}
