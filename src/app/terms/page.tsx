import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'The terms for playing Blockpatch and using its website.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="23 December 2026"
      intro="These terms apply when you use the Blockpatch website and play the game."
      sections={[
        {
          heading: 'Using the game',
          paragraphs: ['You may play Blockpatch for personal, non-commercial use.'],
        },
        {
          heading: 'Ownership',
          paragraphs: [
            'The game, its name, artwork, and the content of this website belong to the game\u2019s owner. Do not copy them for another product without permission.',
          ],
        },
        {
          heading: 'Ads and third parties',
          paragraphs: [
            'The game shows ads from third parties. We do not control what they show. Their own terms and privacy policies apply to them.',
          ],
        },
        {
          heading: 'No warranty',
          paragraphs: [
            'The game and website are provided as they are. We do not guarantee that they will always be available or free of errors.',
          ],
        },
        {
          heading: 'Changes to these terms',
          paragraphs: ['We may update these terms. If you keep using the game or website after an update, you accept the updated terms.'],
        },
        {
          heading: 'Questions',
          paragraphs: ['Send questions about these terms through the game\u2019s store listing.'],
        },
      ]}
    />
  );
}
