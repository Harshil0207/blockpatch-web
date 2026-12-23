import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/LegalPage';
import { FAQ, GUIDES } from '@/content/site';

const EMAIL = 'multicodegenius@gmail.com';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Help with Blockpatch: answers to common questions, guides to the modes and scoring, and how to report a problem.',
  alternates: { canonical: '/support' },
};

export default function SupportPage() {
  return (
    <LegalPage
      title="Support"
      updated="23 December 2026"
      intro="Find quick answers here, or read a guide. If something is still wrong, see the contact page for how to report it."
      sections={[
        {
          heading: 'Guides',
          paragraphs: ['Each guide covers one part of the game in depth.'],
        },
        {
          heading: 'Common questions',
          paragraphs: ['These are the questions players ask most often.'],
        },
        {
          heading: 'Still need help?',
          paragraphs: [`Email us at ${EMAIL}, or send a message through the game\u2019s store listing.`],
        },
      ]}
    >
      <ul className="mt-6 flex flex-col gap-3 text-base font-semibold">
        {GUIDES.map(guide => (
          <li key={guide.slug}>
            <Link href={`/${guide.slug}`} className="text-block-yellow underline-offset-4 hover:underline">
              {guide.h1}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-col gap-8">
        {FAQ.map(item => (
          <div key={item.question}>
            <h3 className="text-lg font-bold">{item.question}</h3>
            <p className="mt-2 text-pretty text-base text-muted">{item.answer}</p>
          </div>
        ))}
      </div>
    </LegalPage>
  );
}
