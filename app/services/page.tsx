import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BarChart3, Bot, Briefcase, FileText, Globe, Megaphone, PenTool, Sparkles } from 'lucide-react';
import { services, type ServiceSlug } from '../../content/services';
import { solutions } from '../../content/solutions';
import { solutionsEs } from '../../content/es/solutions';
import Bi from '../../components/Bi';
import JsonLd from '../../components/JsonLd';
import ContactSection from '../../components/ContactSection';
import LiquidBackdrop from '../../components/LiquidBackdrop';
import { breadcrumbJsonLd, buildMetadata, collectionPageJsonLd } from '../../lib/seo';

// All services on one page. The "Services" links in the header and footer open this page; the cards of
// the home page's services section still go straight to each service page.
const TITLE = 'AI Automation, Website and Marketing Services';
const DESCRIPTION =
    'Every Xtek AI service in one place: growth audits, admin automation, AI agents and chatbots, digital marketing and AEO, web design and content creation.';

export const metadata: Metadata = buildMetadata({
    title: `${TITLE} | Xtek AI`,
    description: DESCRIPTION,
    path: '/services',
});

const ICONS: Record<ServiceSlug, React.ReactNode> = {
    'smartflow-ai-growth-audit': <BarChart3 className="w-6 h-6" />,
    'executive-ai-admin-automation': <FileText className="w-6 h-6" />,
    'ai-agents-chatbots': <Bot className="w-6 h-6" />,
    'digital-marketing-aeo': <Megaphone className="w-6 h-6" />,
    'web-design-development': <Globe className="w-6 h-6" />,
    'content-creation': <PenTool className="w-6 h-6" />,
};

export default function ServicesIndex() {
    const ordered = [...services].sort((a, b) => a.homeIndex - b.homeIndex);
    return (
        <>
            <JsonLd
                data={[
                    collectionPageJsonLd(TITLE, DESCRIPTION, '/services'),
                    breadcrumbJsonLd([
                        { name: 'Home', path: '/' },
                        { name: 'Services', path: '/services' },
                    ]),
                ]}
            />
            <div className="relative isolate pt-32 pb-8 px-6 max-w-6xl mx-auto">
                <LiquidBackdrop />
                <header className="text-center mb-16">
                    <p className="text-sm font-semibold tracking-wider text-primary-light uppercase mb-4"><Bi en="Services" es="Servicios" /></p>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text leading-tight">
                        <Bi en="Everything We Build for Your Business" es="Todo lo que construimos para tu negocio" />
                    </h1>
                    <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
                        <Bi
                            en="Six services that work together: we find where you lose time and customers, then build the website, AI agents, automations and marketing to fix it. Every package is adapted to your business."
                            es="Seis servicios que trabajan juntos: encontramos dónde pierdes tiempo y clientes, y luego construimos la web, los agentes de IA, las automatizaciones y el marketing para resolverlo. Cada paquete se adapta a tu negocio."
                        />
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-6">
                    {ordered.map((s) => {
                        const inside = solutions.filter((x) => x.parent.href === `/services/${s.slug}`);
                        return (
                            <article key={s.slug} className="liquid-glass p-8 flex flex-col">
                                <div className="w-12 h-12 bg-primary-light/20 text-primary-light rounded-2xl flex items-center justify-center mb-5">
                                    {ICONS[s.slug]}
                                </div>
                                <h2 className="text-2xl font-semibold mb-3 text-white">
                                    <Link href={`/services/${s.slug}`} className="hover:text-accent transition-colors">
                                        <Bi en={s.en.name} es={s.es.name} />
                                    </Link>
                                </h2>
                                <p className="text-white/60 mb-5"><Bi en={s.en.intro} es={s.es.intro} /></p>
                                {inside.length > 0 && (
                                    <div className="mb-6">
                                        <p className="text-xs font-semibold tracking-wider text-white/40 uppercase mb-3"><Bi en="Includes solutions like" es="Incluye soluciones como" /></p>
                                        <ul className="flex flex-wrap gap-2">
                                            {inside.map((x) => (
                                                <li key={x.slug}>
                                                    <Link href={`/solutions/${x.slug}`} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/10 text-sm text-white/70 hover:border-primary-light hover:text-white transition-colors">
                                                        <Sparkles className="w-3.5 h-3.5 text-primary-light" />
                                                        <Bi en={x.name} es={solutionsEs[x.slug]?.name ?? x.name} />
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                <Link href={`/services/${s.slug}`} className="mt-auto text-sm text-primary-light inline-flex items-center gap-1 hover:text-accent transition-colors">
                                    <Bi en="See the service" es="Ver el servicio" /> <ArrowRight className="w-4 h-4" />
                                </Link>
                            </article>
                        );
                    })}
                </div>

                <section className="mt-20 grid sm:grid-cols-3 gap-6" aria-label="More ways to explore">
                    {[
                        { href: '/solutions', icon: <Sparkles className="w-5 h-5" />, en: ['All solutions', 'The specific automations inside each service, step by step.'], es: ['Todas las soluciones', 'Las automatizaciones específicas de cada servicio, paso a paso.'] },
                        { href: '/industries', icon: <Briefcase className="w-5 h-5" />, en: ['Industries we serve', 'How these services fit salons, contractors, clinics and more.'], es: ['Industrias que atendemos', 'Cómo encajan estos servicios en salones, contratistas, clínicas y más.'] },
                        { href: '/products', icon: <Bot className="w-5 h-5" />, en: ['Digital products', 'Ready-made tools like MyLoyalink, our digital loyalty cards.'], es: ['Productos digitales', 'Herramientas listas para usar, como MyLoyalink, nuestras tarjetas de lealtad digitales.'] },
                    ].map((c) => (
                        <Link key={c.href} href={c.href} className="liquid-glass p-6 group">
                            <span className="text-primary-light mb-3 inline-flex">{c.icon}</span>
                            <h2 className="text-lg font-semibold text-white mb-2 group-hover:text-accent transition-colors"><Bi en={c.en[0]} es={c.es[0]} /></h2>
                            <p className="text-sm text-white/60"><Bi en={c.en[1]} es={c.es[1]} /></p>
                        </Link>
                    ))}
                </section>

                <p className="text-center text-white/50 mt-12">
                    <Bi en="Not sure where to start? Most clients begin with a free call." es="¿No sabes por dónde empezar? La mayoría de los clientes empieza con una llamada gratuita." />{' '}
                    <a href="#contact" className="text-primary-light underline underline-offset-2 hover:text-accent"><Bi en="Tell us about your business" es="Cuéntanos de tu negocio" /></a>.
                </p>
            </div>
            <ContactSection />
        </>
    );
}
