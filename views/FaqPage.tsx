"use client";

import React from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { faqCategories } from '../content/faq';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT } from '../lib/seo';
import ContactSection from '../components/ContactSection';
import CtaButton from '../components/CtaButton';

const UI = {
    en: {
        home: 'Home',
        badge: 'Knowledge Base',
        title: 'Frequently asked',
        titleHighlight: 'questions',
        intro: 'Clear answers to the questions business owners ask most about websites, Google and AI search, digital marketing, AI chatbots and automation.',
        topics: 'Topics',
        ctaTitle: 'Have a question that is not here?',
        ctaText: 'Book a free call and we will answer it for your business specifically, in English or Spanish.',
        cta: 'Book a free call',
        contact: 'Send us a message',
        otherLanguage: 'Leer en español',
    },
    es: {
        home: 'Inicio',
        badge: 'Centro de respuestas',
        title: 'Preguntas',
        titleHighlight: 'frecuentes',
        intro: 'Respuestas claras a lo que más preguntan los dueños de negocios sobre páginas web, Google y buscadores con IA, marketing digital, chatbots de IA y automatización.',
        topics: 'Temas',
        ctaTitle: '¿Tu pregunta no está aquí?',
        ctaText: 'Agenda una llamada gratuita y te la respondemos pensando en tu negocio, en inglés o en español.',
        cta: 'Agenda una llamada gratuita',
        contact: 'Envíanos un mensaje',
        otherLanguage: 'Read in English',
    },
};

const PATHS = { en: '/faq', es: '/es/preguntas-frecuentes' };

/**
 * FAQ page: topic links, then every question grouped by topic. Answers stay in the HTML for search engines and AI.
 * /faq follows the site language; /es/preguntas-frecuentes passes lang="es" so the Spanish answers have their own URL.
 */
const FaqPage: React.FC<{ lang?: 'en' | 'es' }> = ({ lang: fixedLang }) => {
    const { lang: siteLang } = useLanguage();
    const lang = fixedLang ?? siteLang;
    const ui = UI[lang];
    const other = lang === 'es' ? 'en' : 'es';

    return (
        <article className="pt-28 md:pt-36 pb-20 px-5 md:px-6">
            <header className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
                <nav aria-label="Breadcrumb" className="text-xs text-white/40 mb-6">
                    <Link href="/" className="hover:text-white">{ui.home}</Link>
                    <span className="mx-2">/</span>
                    <span className="text-white/60">{lang === 'es' ? 'Preguntas frecuentes' : 'FAQ'}</span>
                </nav>
                <span className="inline-block px-3 py-1 rounded-full border border-primary-light/60 text-[10px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest text-primary-light mb-6">
                    {ui.badge}
                </span>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.08] mb-6 !text-white">
                    {ui.title}{' '}
                    <span className="font-serif italic font-medium text-accent">{ui.titleHighlight}</span>
                </h1>
                <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">{ui.intro}</p>
                <Link href={PATHS[other]} hrefLang={other} className="inline-block mt-6 text-sm font-semibold text-accent hover:text-white transition-colors">
                    {ui.otherLanguage} →
                </Link>
            </header>

            {/* Topics */}
            <nav aria-label={ui.topics} className="max-w-4xl mx-auto mb-12 md:mb-16 flex flex-wrap justify-center gap-2">
                {faqCategories.map((category) => (
                    <a
                        key={category.id}
                        href={`#${category.id}`}
                        className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 hover:text-white hover:border-accent transition-colors"
                    >
                        {category[lang].title}
                    </a>
                ))}
            </nav>

            {faqCategories.map((category) => (
                <section key={category.id} id={category.id} className="max-w-3xl mx-auto mb-14 md:mb-20 scroll-mt-28">
                    <h2 className="text-2xl md:text-3xl font-bold text-accent mb-6 md:mb-8">{category[lang].title}</h2>
                    <div className="space-y-3">
                        {category.items.map((item) => (
                            <details key={item.id} id={item.id} className="group glass rounded-2xl px-5 md:px-6 py-4 scroll-mt-28">
                                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-white min-h-11">
                                    <h3 className="text-base md:text-lg">{item[lang].q}</h3>
                                    <ChevronDown className="flex-none w-5 h-5 text-primary-light transition-transform group-open:rotate-180" />
                                </summary>
                                <p className="mt-3 text-white/65 leading-relaxed">{item[lang].a}</p>
                            </details>
                        ))}
                    </div>
                </section>
            ))}

            <section className="max-w-4xl mx-auto text-center mb-16 md:mb-24 glass rounded-[32px] p-8 md:p-14">
                <h2 className="text-2xl md:text-4xl font-bold mb-4">{ui.ctaTitle}</h2>
                <p className="text-white/65 text-lg mb-8 max-w-2xl mx-auto">{ui.ctaText}</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <CtaButton href={CONTACT.calendlyUrl}>{ui.cta}</CtaButton>
                    {/* The site's contact form is English-only, so the Spanish page links to it instead of embedding it. */}
                    <CtaButton href={lang === 'es' ? '/#contact' : '#contact'} variant="secondary" arrow={false}>{ui.contact}</CtaButton>
                </div>
            </section>

            {lang === 'en' && <ContactSection />}
        </article>
    );
};

export default FaqPage;
