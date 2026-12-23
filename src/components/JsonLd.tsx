import { FAQ, SITE } from '@/content/site';

/**
 * Structured data for search engines. Static, built from the same content as the page,
 * so the markup never describes something the visitor cannot see.
 */
export function JsonLd() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.officialUrl,
        name: SITE.name,
        description: SITE.description,
        inLanguage: 'en',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE.url}/#app`,
        name: SITE.name,
        description: SITE.description,
        url: SITE.officialUrl,
        applicationCategory: 'GameApplication',
        operatingSystem: 'Android, iOS',
        genre: 'Puzzle',
        isAccessibleForFree: true,
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE.url}/#faq`,
        mainEntity: FAQ.map(item => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so no string in the content can close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  );
}
