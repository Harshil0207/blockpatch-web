import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How the Blockpatch website and game handle information, including ads and data kept on your device.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="23 December 2026"
      intro="This page explains what Blockpatch does with information, on this website and in the game."
      sections={[
        {
          heading: 'This website',
          paragraphs: [
            'This website has no accounts, forms, cookies, or analytics. It does not ask you for personal information.',
            'The web server that delivers these pages may keep standard request logs, as any web host does.',
          ],
        },
        {
          heading: 'Game progress on your device',
          paragraphs: [
            'The game saves your progress, settings, and daily puzzle record on your device. This data stays on your device and is not sent to us.',
            'Uninstalling the app removes this data.',
          ],
        },
        {
          heading: 'Ads',
          paragraphs: [
            'The game shows ads served by Google AdMob. The game asks AdMob for non-personalized ads, so the ads you see are not chosen from your personal interests or browsing history.',
            'AdMob may still use a device identifier to limit how often an ad appears and to prevent fraud and misuse, as described in Google\u2019s privacy policy. You can reset or limit the advertising identifier in your device settings.',
          ],
        },
        {
          heading: 'Permissions',
          paragraphs: ['The game needs internet access to load ads. It does not use your location, contacts, or camera.'],
        },
        {
          heading: 'Changes to this policy',
          paragraphs: ['We may update this policy. The date at the top shows the latest version.'],
        },
        {
          heading: 'Questions',
          paragraphs: ['Send questions about this policy through the game\u2019s store listing.'],
        },
      ]}
    />
  );
}
