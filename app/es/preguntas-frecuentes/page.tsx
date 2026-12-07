import type { Metadata } from 'next';
import FaqPage from '../../../views/FaqPage';
import JsonLd from '../../../components/JsonLd';
import { allFaqs } from '../../../content/faq';
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from '../../../lib/seo';

// Spanish FAQ (same content as /faq, from content/faq.ts), so Spanish answers have their own URL.

const PATH = '/es/preguntas-frecuentes';
const TITLE = 'Preguntas frecuentes: páginas web, SEO, búsqueda con IA, chatbots y automatización | Xtek AI';
const DESCRIPTION =
    'Respuestas a lo que más preguntan los dueños de negocios sobre páginas web, SEO y búsqueda con IA (AEO), marketing digital, chatbots de IA y automatización.';

const base = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });
export const metadata: Metadata = {
    ...base,
    alternates: { canonical: PATH, languages: { en: '/faq', es: PATH } },
    openGraph: { ...base.openGraph, locale: 'es_US' },
};

export default function PreguntasFrecuentes() {
    return (
        <>
            <JsonLd
                data={[
                    { ...faqJsonLd(allFaqs('es')), inLanguage: 'es' },
                    breadcrumbJsonLd([
                        { name: 'Inicio', path: '/' },
                        { name: 'Preguntas frecuentes', path: PATH },
                    ]),
                ]}
            />
            <FaqPage lang="es" />
        </>
    );
}
