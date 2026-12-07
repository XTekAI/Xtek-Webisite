import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Briefcase } from 'lucide-react';
import { industries } from '../../content/industries';
import { industriesEs } from '../../content/es/industries';
import Bi from '../../components/Bi';
import JsonLd from '../../components/JsonLd';
import ContactSection from '../../components/ContactSection';
import LiquidBackdrop from '../../components/LiquidBackdrop';
import { breadcrumbJsonLd, buildMetadata, collectionPageJsonLd } from '../../lib/seo';

const TITLE = 'Industries We Serve: AI Automation for Local Service Businesses';
const DESCRIPTION =
    'AI agents, booking, follow-up and marketing automation for tattoo studios, barbershops, auto repair, cleaning, contractors, plumbers, dental and eye care practices.';

export const metadata: Metadata = buildMetadata({
    title: `${TITLE} | Xtek AI`,
    description: DESCRIPTION,
    path: '/industries',
});

export default function IndustriesIndex() {
    return (
        <>
            <JsonLd
                data={[
                    collectionPageJsonLd(TITLE, DESCRIPTION, '/industries'),
                    breadcrumbJsonLd([
                        { name: 'Home', path: '/' },
                        { name: 'Industries', path: '/industries' },
                    ]),
                ]}
            />
            <div className="relative isolate pt-32 pb-8 px-6 max-w-6xl mx-auto">
                <LiquidBackdrop />
                <header className="text-center mb-16">
                    <p className="text-sm font-semibold tracking-wider text-primary-light uppercase mb-4"><Bi en="Industries" es="Industrias" /></p>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text leading-tight">
                        <Bi en="AI Automation Built for the Way Your Industry Works" es="Automatización con IA hecha a la medida de cómo funciona tu industria" />
                    </h1>
                    <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
                        <Bi
                            en="We have built booking systems, AI agents, follow-up and marketing for studios, shops, contractors and practices. Pick your industry to see what we automate and how a project works."
                            es="Hemos creado sistemas de citas, agentes de IA, seguimiento y marketing para estudios, talleres, contratistas y consultorios. Elige tu industria para ver qué automatizamos y cómo funciona un proyecto."
                        />
                    </p>
                </header>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {industries.map((i) => (
                        <Link key={i.slug} href={`/industries/${i.slug}`} className="liquid-glass p-8 flex flex-col group">
                            <span className="text-xs font-semibold tracking-wider text-primary-light uppercase mb-3 inline-flex items-center gap-2">
                                <Briefcase className="w-4 h-4" /> <Bi en="Industry" es="Industria" />
                            </span>
                            <h2 className="text-2xl font-semibold mb-3 text-white group-hover:text-accent transition-colors"><Bi en={i.name} es={industriesEs[i.slug]?.name ?? i.name} /></h2>
                            <p className="text-white/60 mb-4 flex-1">
                                <Bi
                                    en={i.solutions.slice(0, 3).map((s) => s.title).join(' · ')}
                                    es={(industriesEs[i.slug]?.solutions ?? i.solutions).slice(0, 3).map((s) => s.title).join(' · ')}
                                />
                            </p>
                            <span className="text-sm text-primary-light inline-flex items-center gap-1">
                                <Bi en={`AI automation for ${i.short.toLowerCase()}`} es={`Automatización con IA para ${(industriesEs[i.slug]?.short ?? i.short).toLowerCase()}`} /> <ArrowRight className="w-4 h-4" />
                            </span>
                        </Link>
                    ))}
                </div>

                <p className="text-center text-white/50 mt-12">
                    <Bi en="Don't see your industry? Most service businesses share the same problems." es="¿No ves tu industria? La mayoría de los negocios de servicios tienen los mismos problemas." />{' '}
                    <a href="#contact" className="text-primary-light underline underline-offset-2 hover:text-accent"><Bi en="Tell us about yours" es="Cuéntanos del tuyo" /></a>.
                </p>
            </div>
            <ContactSection />
        </>
    );
}
