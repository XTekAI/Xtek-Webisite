import type { Metadata } from 'next';
import { serviceAreas } from '../../../content/service-areas';
import ServiceAreaLayout from '../../../views/service-areas/ServiceAreaLayout';
import { serviceAreasEs } from '../../../content/es/service-areas';
import { services } from '../../../content/services';
import { industries } from '../../../content/industries';
import { industriesEs } from '../../../content/es/industries';
import JsonLd from '../../../components/JsonLd';
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, serviceAreaJsonLd } from '../../../lib/seo';
import { notFound } from 'next/navigation';

interface Props {
    params: Promise<{ cityId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { cityId } = await params;
    const area = serviceAreas.find((a) => a.id === cityId);

    if (!area) {
        return {
            title: 'Service Area Not Found | Xtek AI',
            robots: { index: false, follow: false },
        };
    }

    return buildMetadata({
        title: `${area.metaTitle} | Xtek AI`,
        description: area.metaDescription,
        path: `/service-areas/${area.id}`,
    });
}

export const dynamicParams = false;

export function generateStaticParams() {
    return serviceAreas.map((area) => ({
        cityId: area.id,
    }));
}

export default async function ServiceAreaPage({ params }: Props) {
    const { cityId } = await params;
    const area = serviceAreas.find((a) => a.id === cityId);

    if (!area) notFound();

    return (
        <>
            {area && (
                <JsonLd
                    data={[
                        serviceAreaJsonLd(area),
                        faqJsonLd(area.faqs),
                        breadcrumbJsonLd([
                            { name: 'Home', path: '/' },
                            { name: area.name, path: `/service-areas/${area.id}` },
                        ]),
                    ]}
                />
            )}
            <ServiceAreaLayout
                area={area}
                es={serviceAreasEs[area.id]}
                serviceNames={Object.fromEntries(services.map((sv) => [sv.slug, { en: sv.en.name, es: sv.es.name }]))}
                otherAreas={serviceAreas.filter((a) => a.id !== area.id).map((a) => ({ id: a.id, name: a.name }))}
                industries={industries.map((i) => ({ slug: i.slug, short: { en: i.short, es: industriesEs[i.slug]?.short ?? i.short } }))}
            />
        </>
    );
}
