import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { solutions, getSolution } from '../../../content/solutions';
import SolutionLayout from '../../../views/solutions/SolutionLayout';
import { solutionsEs } from '../../../content/es/solutions';
import { industries } from '../../../content/industries';
import { industriesEs } from '../../../content/es/industries';
import JsonLd from '../../../components/JsonLd';
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, solutionJsonLd } from '../../../lib/seo';

interface Props {
    params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const solution = getSolution(slug);
    if (!solution) return { title: 'Solution Not Found | Xtek AI', robots: { index: false, follow: false } };
    return buildMetadata({
        title: `${solution.metaTitle} | Xtek AI`,
        description: solution.metaDescription,
        path: `/solutions/${solution.slug}`,
    });
}

export default async function SolutionPage({ params }: Props) {
    const { slug } = await params;
    const solution = getSolution(slug);
    if (!solution) notFound();

    return (
        <>
            <JsonLd
                data={[
                    solutionJsonLd(solution),
                    faqJsonLd(solution.faqs),
                    breadcrumbJsonLd([
                        { name: 'Home', path: '/' },
                        { name: 'Solutions', path: '/solutions' },
                        { name: solution.name, path: `/solutions/${solution.slug}` },
                    ]),
                ]}
            />
            <SolutionLayout
                solution={solution}
                es={solutionsEs[solution.slug]}
                usedBy={industries
                    .filter((i) => i.solutions.some((s) => s.href === `/solutions/${solution.slug}`))
                    .map((i) => ({ slug: i.slug, short: { en: i.short, es: industriesEs[i.slug]?.short ?? i.short } }))}
                otherSolutions={solutions
                    .filter((s) => s.slug !== solution.slug)
                    .map((s) => ({ slug: s.slug, short: { en: s.short, es: solutionsEs[s.slug]?.short ?? s.short } }))}
            />
        </>
    );
}
