import { LinkButton } from './LinkButton';
import { SiteNav } from './SiteNav';
import { Footer } from './Footer';
import { GUIDES, SITE, type GuideDefinition } from '@/content/site';

/** Structured data for one guide: a WebPage and its FAQ. HowTo rich results were retired, so no HowTo markup. */
function guideJsonLd(guide: GuideDefinition) {
  const url = `${SITE.url}/${guide.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: guide.title,
      description: guide.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE.url}/#website` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: guide.faq.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ];
  return { '@context': 'https://schema.org', '@graph': graph };
}

function GuideJsonLd({ guide }: { guide: GuideDefinition }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so no content can close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd(guide)).replace(/</g, '\\u003c') }}
    />
  );
}

/** A guide page: one H1, sectioned body copy, its FAQ, and a next step. Shares the site header and footer. */
export function GuidePage({ slug }: { slug: string }) {
  const guide = GUIDES.find(item => item.slug === slug);
  if (!guide) throw new Error(`Unknown guide: ${slug}`);

  return (
    <>
      <SiteNav />
      <main id="main" className="flex flex-1 flex-col bg-ink">
        <article className="mx-auto w-full max-w-3xl px-6 pt-40 pb-24">
          <p className="text-sm font-bold tracking-wide text-block-yellow uppercase">Guide</p>
          <h1 className="mt-4 text-balance text-5xl leading-none font-bold tracking-tight sm:text-6xl">{guide.h1}</h1>
          <p className="mt-6 text-pretty text-lg text-muted">{guide.intro}</p>

          <div className="mt-16 flex flex-col gap-12">
            {guide.sections.map(section => (
              <section key={section.heading} aria-labelledby={`${guide.slug}-${section.heading.replace(/\s+/g, '-').toLowerCase()}`}>
                <h2
                  id={`${guide.slug}-${section.heading.replace(/\s+/g, '-').toLowerCase()}`}
                  className="text-2xl leading-8 font-bold tracking-tight text-white"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map(paragraph => (
                  <p key={paragraph} className="mt-4 text-pretty text-base text-muted">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <section aria-labelledby={`${guide.slug}-faq`} className="mt-20">
            <h2 id={`${guide.slug}-faq`} className="text-3xl leading-9 font-bold tracking-tight">
              Frequently asked questions
            </h2>
            <dl className="mt-8 divide-y-2 divide-edge border-y-2 border-edge">
              {guide.faq.map(item => (
                <div key={item.question} className="py-6">
                  <dt className="text-lg font-bold text-white">{item.question}</dt>
                  <dd className="mt-3 text-pretty text-base text-muted">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="mt-16 flex flex-wrap items-center gap-4">
            <LinkButton href={guide.primary.href} label={guide.primary.label} tone="yellow" />
            <LinkButton href={guide.secondary.href} label={guide.secondary.label} tone="cyan" />
          </div>
        </article>
      </main>
      <Footer />
      <GuideJsonLd guide={guide} />
    </>
  );
}
