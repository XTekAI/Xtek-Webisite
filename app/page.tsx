import type { Metadata } from 'next';
import PageSwitcher from '../components/PageSwitcher';
import JsonLd from '../components/JsonLd';
import { reviewsJsonLd } from '../content/google-reviews';
import { buildMetadata } from '../lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Xtek AI | AI Automation & Marketing Agency in New Jersey',
  description:
    'New Jersey AI automation agency for small businesses: AI receptionists, lead follow-up, booking and admin automation, websites and AI search marketing.',
  path: '/',
});

export default function Page() {
  return (
    <>
      <JsonLd data={reviewsJsonLd()} />
      <PageSwitcher />
    </>
  );
}
