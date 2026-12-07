"use client";

import Link from 'next/link';
import React from 'react';
import { ArrowRight, CheckCircle, MapPin, Video, Car } from 'lucide-react';

import type { ServiceArea } from '../../content/service-areas';
import type { ServiceAreaCopy } from '../../content/es/service-areas';
import { PAGE_UI } from '../../content/es/ui';
import { useLanguage } from '../../context/LanguageContext';
import ContactSection from '../../components/ContactSection';
import LiquidBackdrop from '../../components/LiquidBackdrop';
import CtaButton from '../../components/CtaButton';

const pill =
    'px-5 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/80 hover:text-accent hover:border-primary-light/40 transition-colors';

type Bilingual = { en: string; es: string };

const UI = {
    en: {
        howWeHelp: (name: string) => `How we help businesses in ${name}`,
        learnMore: 'Learn more',
        around: (name: string) => `Areas we serve around ${name}`,
        howWeWork: 'How we work with you',
        video: 'Strategy sessions and check-ins over video calls, at times that fit your schedule.',
        inPerson: 'In-person visits when you are within driving distance of our New Jersey base.',
        auditFirst: 'Every project starts with an audit, so you know what will be automated and why before anything is built.',
        otherAreas: 'Other areas we serve',
        automationIn: (name: string) => `AI automation in ${name}`,
        stories: 'Success stories',
        blog: 'AI automation blog',
        industriesIn: (name: string) => `Industries we work with in ${name}`,
        contactTitle: (name: string) => `Let's talk about your ${name} business`,
        contactSubtitle: "Answer a few quick questions and we'll get back to you to plan your free strategy call.",
    },
    es: {
        howWeHelp: (name: string) => `Cómo ayudamos a los negocios de ${name}`,
        learnMore: 'Ver más',
        around: (name: string) => `Zonas que atendemos alrededor de ${name}`,
        howWeWork: 'Cómo trabajamos contigo',
        video: 'Sesiones de estrategia y seguimiento por videollamada, en horarios que te acomoden.',
        inPerson: 'Visitas en persona cuando estás a una distancia razonable en carro de nuestra base en New Jersey.',
        auditFirst: 'Cada proyecto empieza con una auditoría, para que sepas qué se va a automatizar y por qué antes de construir nada.',
        otherAreas: 'Otras zonas que atendemos',
        automationIn: (name: string) => `Automatización con IA en ${name}`,
        stories: 'Casos de éxito',
        blog: 'Blog de automatización con IA',
        industriesIn: (name: string) => `Industrias con las que trabajamos en ${name}`,
        contactTitle: (name: string) => `Hablemos de tu negocio en ${name}`,
        contactSubtitle: 'Responde unas preguntas rápidas y te contactaremos para planear tu llamada estratégica gratis.',
    },
};

export interface ServiceAreaLayoutProps {
    area: ServiceArea;
    /** Spanish copy of this area (the server passes only this page's text). */
    es?: ServiceAreaCopy;
    serviceNames: Record<string, Bilingual>;
    otherAreas: { id: string; name: string }[];
    industries: { slug: string; short: Bilingual }[];
}

const ServiceAreaLayout: React.FC<ServiceAreaLayoutProps> = ({ area: en, es, serviceNames, otherAreas, industries }) => {
    const { lang } = useLanguage();
    const ui = UI[lang];
    const shared = PAGE_UI[lang];
    const copy = lang === 'es' && es ? es : undefined;
    const area = copy
        ? { ...en, ...copy, serviceFocus: en.serviceFocus.map((f, i) => ({ ...f, text: copy.serviceFocus[i] ?? f.text })) }
        : en;
    const label = area.kind === 'City' && area.name !== 'New York City' ? `${area.name}, ${area.state}` : area.name;

    return (
        <div className="relative isolate pt-32 pb-24 px-6 max-w-7xl mx-auto">
            <LiquidBackdrop />
            {/* Hero */}
            <header className="text-center mb-20 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-primary-light/10 blur-[100px] rounded-full"></div>
                <p className="relative text-sm font-semibold tracking-wider text-primary-light uppercase mb-4 inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> {label}
                </p>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text max-w-4xl mx-auto leading-tight relative">{area.heroTitle}</h1>
                <p className="text-xl md:text-2xl text-white/60 mb-10 max-w-3xl mx-auto leading-relaxed relative">{area.heroSub}</p>
                <div className="relative flex justify-center">
                    <CtaButton>{shared.bookCall}</CtaButton>
                </div>
            </header>

            {/* Intro */}
            <section className="max-w-3xl mx-auto mb-20 space-y-6 text-lg text-white/70 leading-relaxed">
                {area.intro.map((p, i) => (
                    <p key={i}>{p}</p>
                ))}
            </section>

            {/* Services */}
            <section className="mb-20" aria-labelledby="services-heading">
                <h2 id="services-heading" className="text-3xl font-bold text-center mb-12">
                    {ui.howWeHelp(area.name)}
                </h2>
                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {area.serviceFocus.map(({ slug, text }) => {
                        const name = serviceNames[slug];
                        if (!name) return null;
                        return (
                            <Link
                                key={slug}
                                href={`/services/${slug}`}
                                className="liquid-glass p-8 text-left group"
                            >
                                <h3 className="text-2xl font-semibold mb-3 text-white group-hover:text-accent transition-colors">
                                    {name[lang]}
                                </h3>
                                <p className="text-white/60 mb-4">{text}</p>
                                <span className="text-sm text-primary-light inline-flex items-center gap-1">
                                    {ui.learnMore} <ArrowRight className="w-4 h-4" />
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Towns + how we work */}
            <section className="mb-20 max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
                <div className="liquid-glass p-10">
                    <h2 className="text-2xl font-bold mb-6">{ui.around(area.name)}</h2>
                    <ul className="grid grid-cols-2 gap-3 text-white/70">
                        {area.towns.map((t) => (
                            <li key={t} className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-primary-light shrink-0" /> {t}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="liquid-glass p-10">
                    <h2 className="text-2xl font-bold mb-6">{ui.howWeWork}</h2>
                    <div className="space-y-5 text-white/70">
                        <p className="flex gap-3">
                            <Video className="w-6 h-6 text-primary-light shrink-0" />
                            {ui.video}
                        </p>
                        <p className="flex gap-3">
                            <Car className="w-6 h-6 text-primary-light shrink-0" />
                            {ui.inPerson}
                        </p>
                        <p className="flex gap-3">
                            <CheckCircle className="w-6 h-6 text-primary-light shrink-0" />
                            {ui.auditFirst}
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="max-w-3xl mx-auto mb-20" aria-labelledby="faq-heading">
                <h2 id="faq-heading" className="text-3xl font-bold text-center mb-12">
                    {shared.faqTitle}
                </h2>
                <div className="space-y-6">
                    {area.faqs.map((f) => (
                        <div key={f.q} className="liquid-glass p-8">
                            <h3 className="relative text-xl font-bold mb-3">{f.q}</h3>
                            <p className="text-white/60">{f.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Internal links */}
            <nav aria-label={shared.moreFrom} className="max-w-4xl mx-auto mb-16 text-center">
                <h2 className="text-2xl font-bold mb-8">{ui.otherAreas}</h2>
                <div className="flex flex-wrap justify-center gap-3">
                    {otherAreas.map((a) => (
                        <Link key={a.id} href={`/service-areas/${a.id}`} className={pill}>
                            {ui.automationIn(a.name)}
                        </Link>
                    ))}
                    <Link href="/stories" className={pill}>{ui.stories}</Link>
                    <Link href="/blog" className={pill}>{ui.blog}</Link>
                </div>
                <h2 className="text-2xl font-bold mt-12 mb-8">{ui.industriesIn(area.name)}</h2>
                <div className="flex flex-wrap justify-center gap-3">
                    {industries.map((i) => (
                        <Link key={i.slug} href={`/industries/${i.slug}`} className={pill}>
                            {i.short[lang]}
                        </Link>
                    ))}
                </div>
            </nav>

            <ContactSection title={ui.contactTitle(area.name)} subtitle={ui.contactSubtitle} />
        </div>
    );
};

export default ServiceAreaLayout;
