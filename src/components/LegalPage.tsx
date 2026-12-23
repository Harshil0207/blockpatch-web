import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { SiteNav } from './SiteNav';

export type LegalSection = { heading: string; paragraphs: ReadonlyArray<string> };

/** Shared layout for the privacy policy and terms of use: site header, readable text, and the footer. */
export function LegalPage({
  title,
  updated,
  intro,
  sections,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: ReadonlyArray<LegalSection>;
  children?: ReactNode;
}) {
  return (
    <>
      <SiteNav />
      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-6 pt-36 pb-24">
        <h1 className="text-balance text-5xl leading-none tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-4 text-sm font-semibold text-subtle">Last updated {updated}</p>
        <p className="mt-8 text-pretty text-lg text-muted">{intro}</p>
        <div className="mt-12 flex flex-col gap-10">
          {sections.map(section => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold tracking-tight">{section.heading}</h2>
              <div className="mt-4 flex flex-col gap-4 text-pretty text-base text-muted">
                {section.paragraphs.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        {children}
      </main>
      <Footer />
    </>
  );
}
