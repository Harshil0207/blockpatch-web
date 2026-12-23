'use client';

import dynamic from 'next/dynamic';
import { FINAL_CTA } from '@/content/site';
import { LinkButton } from '@/components/LinkButton';

const TowerCanvas = dynamic(() => import('@/components/hero/TowerCanvas'), { ssr: false });

export function FinalCta() {
  return (
    <section aria-labelledby="final-heading" className="slant-top -mt-12 overflow-hidden bg-night px-6 pt-36 pb-28 sm:-mt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <h2 id="final-heading" className="max-w-[620px] text-balance text-5xl leading-none font-bold tracking-tight sm:text-6xl">
            {FINAL_CTA.headline}
          </h2>
          <p className="mt-6 max-w-[560px] text-pretty text-lg text-muted">{FINAL_CTA.body}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href={FINAL_CTA.primaryCta.href} label={FINAL_CTA.primaryCta.label} tone="pink" />
            <LinkButton href={FINAL_CTA.secondaryCta.href} label={FINAL_CTA.secondaryCta.label} tone="cyan" />
          </div>
        </div>

        <div className="relative h-[360px] w-full overflow-hidden rounded-3xl bg-panel sm:h-[460px]">
          <TowerCanvas />
        </div>
      </div>
    </section>
  );
}
