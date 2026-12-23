import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

const EMAIL = 'multicodegenius@gmail.com';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'How to contact the Blockpatch team: send a message through the game\u2019s store listing.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <LegalPage
      title="Contact"
      updated="23 December 2026"
      intro="Questions, feedback, and reports all go through the game\u2019s store listing, so your message reaches the team with the app and device details the store provides."
      sections={[
        {
          heading: 'How to get in touch',
          paragraphs: [
            'Open the Blockpatch page in Google Play or the App Store and use the developer contact link there.',
            'Before you write, check the support page. Many common questions are answered there.',
          ],
        },
        {
          heading: 'What to include',
          paragraphs: [
            'Tell us your device and operating system version, the game mode you were playing, and what you expected to happen. A short description and a screenshot help us find the problem quickly.',
          ],
        },
        {
          heading: 'Privacy requests',
          paragraphs: [
            'For questions about data or ads, read the privacy policy first. It explains what the game stores on your device and how ads work.',
          ],
        },
      ]}
    >
      <div className="mt-12 rounded-3xl border-2 border-edge bg-well p-6">
        <p className="text-sm font-bold tracking-wide text-subtle uppercase">Email</p>
        <a href={`mailto:${EMAIL}`} className="mt-3 inline-block text-xl font-bold text-block-yellow underline-offset-4 hover:underline">
          {EMAIL}
        </a>
      </div>
    </LegalPage>
  );
}
