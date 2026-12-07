"use client";

import Link from 'next/link';
import React from 'react';
import { ArrowRight, CircleAlert, Briefcase } from 'lucide-react';

import type { Industry } from '../../content/industries';
import type { IndustryCopy } from '../../content/es/industries';
import { PAGE_UI } from '../../content/es/ui';
import { useLanguage } from '../../context/LanguageContext';
import ContactSection from '../../components/ContactSection';
import LiquidBackdrop from '../../components/LiquidBackdrop';
import CtaButton from '../../components/CtaButton';

const pill =
    'px-5 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/80 hover:text-accent hover:border-accent/40 transition-colors';

export interface IndustryLayoutProps {
    industry: Industry;
    /** Spanish copy of this industry (the server passes only this page's text, not the whole file). */
    es?: IndustryCopy;
    otherIndustries: { slug: string; short: { en: string; es: string } }[];
    areas: { id: string; name: string }[];
}

const IndustryLayout: React.FC<IndustryLayoutProps> = ({ industry: en, es, otherIndustries, areas }) => {
    const { lang } = useLanguage();
    const ui = PAGE_UI[lang];
    const copy = lang === 'es' && es ? es : en;
    const solutions = en.solutions.map((s, i) => ({ ...s, ...(copy === es ? es.solutions[i] : {}) }));

    return (
        <div className="relative isolate pt-32 pb-24 px-6 max-w-7xl mx-auto">
            <LiquidBackdrop />

            {/* Hero */}
            <header className="text-center mb-20 relative">
                <p className="text-sm font-semibold tracking-wider text-primary-light uppercase mb-4 inline-flex items-center gap-2">
                    <Briefcase className="w-4 h-4" /> {ui.industries} · {copy.short}
                </p>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text max-w-4xl mx-auto leading-tight">{copy.heroTitle}</h1>
                <p className="text-xl md:text-2xl text-white/60 mb-10 max-w-3xl mx-auto leading-relaxed">{copy.heroSub}</p>
                <div className="flex justify-center">
                    <CtaButton>{ui.bookCall}</CtaButton>
                </div>
            </header>

            {/* Intro */}
            <section className="max-w-3xl mx-auto mb-20 space-y-6 text-lg text-white/70 leading-relaxed">
                {copy.intro.map((p, i) => (
                    <p key={i}>{p}</p>
                ))}
            </section>

            {/* Pain points */}
            <section className="max-w-4xl mx-auto mb-20 liquid-glass p-10" aria-labelledby="pain-heading">
                <h2 id="pain-heading" className="text-2xl md:text-3xl font-bold mb-8">
                    {ui.painTitle}
                </h2>
                <ul className="grid md:grid-cols-2 gap-4 text-white/75">
                    {copy.painPoints.map((p) => (
                        <li key={p} className="flex gap-3">
                            <CircleAlert className="w-5 h-5 text-accent shrink-0 mt-0.5" /> {p}
                        </li>
                    ))}
                </ul>
            </section>

            {/* Solutions */}
            <section className="mb-20" aria-labelledby="solutions-heading">
                <h2 id="solutions-heading" className="text-3xl font-bold text-center mb-12">
                    {ui.automateFor(copy.short)}
                </h2>
                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {solutions.map((s) => (
                        <Link key={s.href + s.title} href={s.href} className="liquid-glass p-8 text-left group">
                            <h3 className="text-2xl font-semibold mb-3 text-white group-hover:text-accent transition-colors">{s.title}</h3>
                            <p className="text-white/60 mb-4">{s.text}</p>
                            <span className="text-sm text-primary-light inline-flex items-center gap-1">
                                {s.href.startsWith('/solutions/') ? ui.seeHow : ui.seeService} <ArrowRight className="w-4 h-4" />
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Steps */}
            <section className="max-w-5xl mx-auto mb-20" aria-labelledby="steps-heading">
                <h2 id="steps-heading" className="text-3xl font-bold text-center mb-12">
                    {ui.howProject}
                </h2>
                <ol className="grid md:grid-cols-4 gap-6">
                    {copy.steps.map((s, i) => (
                        <li key={s.title} className="liquid-glass p-6">
                            <span className="text-sm font-bold text-accent">{ui.step} {i + 1}</span>
                            <h3 className="text-lg font-semibold mt-2 mb-2">{s.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{s.text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            {/* FAQ */}
            <section className="max-w-3xl mx-auto mb-20" aria-labelledby="faq-heading">
                <h2 id="faq-heading" className="text-3xl font-bold text-center mb-12">
                    {ui.faqTitle}
                </h2>
                <div className="space-y-6">
                    {copy.faqs.map((f) => (
                        <div key={f.q} className="liquid-glass p-8">
                            <h3 className="relative text-xl font-bold mb-3">{f.q}</h3>
                            <p className="text-white/60">{f.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Internal links */}
            <nav aria-label={ui.moreFrom} className="max-w-4xl mx-auto mb-12 text-center">
                <h2 className="text-2xl font-bold mb-6">{ui.otherIndustries}</h2>
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {otherIndustries.map((i) => (
                        <Link key={i.slug} href={`/industries/${i.slug}`} className={pill}>
                            {i.short[lang]}
                        </Link>
                    ))}
                </div>
                <h2 className="text-2xl font-bold mb-6">{ui.areasWeServe}</h2>
                <div className="flex flex-wrap justify-center gap-3">
                    {areas.map((a) => (
                        <Link key={a.id} href={`/service-areas/${a.id}`} className={pill}>
                            {a.name}
                        </Link>
                    ))}
                    <span className="px-5 py-2 text-sm text-white/50">{ui.nationwide}</span>
                </div>
            </nav>

            <ContactSection title={ui.contactTitle} subtitle={ui.contactSubtitle} />
        </div>
    );
};

export default IndustryLayout;
