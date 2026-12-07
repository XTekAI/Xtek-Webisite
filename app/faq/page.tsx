import type { Metadata } from 'next';
import FaqPage from '../../views/FaqPage';
import JsonLd from '../../components/JsonLd';
import { allFaqs } from '../../content/faq';
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from '../../lib/seo';

// English FAQ. The Spanish version is /es/preguntas-frecuentes; both read content/faq.ts.

const PATH = '/faq';
const TITLE = 'FAQ: Websites, SEO, AI Search, Chatbots & Automation | Xtek AI';
const DESCRIPTION =
    'Answers to the questions business owners ask most about websites, SEO and AI search (AEO), digital marketing, AI chatbots and automation, from Xtek AI in New Jersey.';

const base = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });
export const metadata: Metadata = {
    ...base,
    alternates: { canonical: PATH, languages: { en: PATH, es: '/es/preguntas-frecuentes' } },
};

export default function Faq() {
    return (
        <>
            <JsonLd
                data={[
                    faqJsonLd(allFaqs('en')),
                    breadcrumbJsonLd([
                        { name: 'Home', path: '/' },
                        { name: 'FAQ', path: PATH },
                    ]),
                ]}
            />
            <FaqPage lang="en" />
        </>
    );
}
