"use client";

import Link from 'next/link';
import LiquidBackdrop from '../components/LiquidBackdrop';
import Image from 'next/image';
import { useRouter, usePathname, useParams, redirect } from 'next/navigation';

import { isValidEmail, isValidPersonName, sanitizePersonName } from '../lib/formValidation';
import React, { useRef, useState } from 'react';

import { getPostBySlug, getRelatedPosts } from '../lib/blogLoader';
import { serviceAreas } from '../content/service-areas';
import { toIsoDate } from '../lib/seo';
import { useLanguage } from '../context/LanguageContext';
import { MagnetizeButton } from '../components/ui/magnetize-button';

import NewsletterConsentField from '../components/NewsletterConsentField';
import Honeypot from '../components/Honeypot';
import TurnstileWidget, { type TurnstileWidgetHandle } from '../components/TurnstileWidget';
import { buildNewsletterConsentRecord } from '../lib/contactConsent';
import { submitLead } from '../lib/submitLead';
import { homeHref } from '../lib/navigation';
const BlogPost: React.FC = () => {
    const params = useParams<{ slug: string }>();
    const slug = params?.slug;
    const router = useRouter();
    // @ts-ignore
    const { t, lang } = useLanguage();
    const post = getPostBySlug(slug || '', lang);

    const [newsletterData, setNewsletterData] = useState({ name: '', email: '', preferredLanguage: lang });
    // The preferred language follows the site language when the visitor switches it (the saved choice
    // only applies after the first render).
    const [formLang, setFormLang] = useState(lang);
    if (formLang !== lang) {
        setFormLang(lang);
        setNewsletterData((prev) => ({ ...prev, preferredLanguage: lang }));
    }
    const [submitted, setSubmitted] = useState(false);
    const [consentChecked, setConsentChecked] = useState(false);
    const [consentError, setConsentError] = useState(false);
    const [newsletterError, setNewsletterError] = useState('');
    const [honeypot, setHoneypot] = useState('');
    const [turnstileToken, setTurnstileToken] = useState('');
    const turnstileRef = useRef<TurnstileWidgetHandle>(null);

    const handleBookConsultation = (e: React.MouseEvent) => {
        e.preventDefault();
        router.push(homeHref('contact'));
    };

    if (!post) {
        return (
            <div className="pt-40 pb-24 px-6 min-h-screen text-center">
                <h1 className="text-4xl font-bold mb-4">{t.blog.not_found}</h1>
                <Link href="/blog" className="text-primary-light hover:underline">{t.blog.return_blog}</Link>
            </div>
        );
    }

    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const { name, email } = newsletterData;

        if (!name || !email) {
            alert(t.contact.validation_error);
            return;
        }
        if (!isValidPersonName(name)) {
            setNewsletterError(t.contact.error_person_name);
            return;
        }
        if (!isValidEmail(email)) {
            setNewsletterError(t.contact.error_email);
            return;
        }
        setNewsletterError('');

        if (!consentChecked) {
            setConsentError(true);
            return;
        }

        const ok = await submitLead(
            { name, email, preferredLanguage: newsletterData.preferredLanguage, ...buildNewsletterConsentRecord(lang, consentChecked), source: 'blog_post_newsletter' },
            turnstileToken,
            honeypot,
        );

        if (ok) {
            setSubmitted(true);
            setNewsletterData({ name: '', email: '', preferredLanguage: lang });
            setConsentChecked(false);
            setConsentError(false);
            setHoneypot('');
            setTurnstileToken('');
        } else {
            alert(t.contact.submit_error);
            turnstileRef.current?.reset();
        }
    };

    return (
        <div className="pt-40 pb-24 px-6 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <Link href="/blog"
                    className="flex items-center gap-2 text-white/50 hover:text-accent transition-colors mb-12 group"
                >
                    <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    {t.blog.back_list}
                </Link>

                <div className="glass rounded-[40px] overflow-hidden border border-white/5 p-8 md:p-12 mb-12">
                    <div className="flex gap-3 mb-6 flex-wrap">
                        {post.tags.map((tag: string) => (
                            <span key={tag} className="px-3 py-1 bg-primary-light/20 text-primary-light rounded-full text-xs font-bold uppercase tracking-widest">{tag}</span>
                        ))}
                    </div>
                    {lang === 'es' && post.lang === 'en' && (
                        <p className="mb-6 text-sm text-white/60 italic">{t.blog.english_only}</p>
                    )}
                    <h1 lang={post.lang} className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{post.title}</h1>
                    <div className="flex items-center gap-4 text-white/40 text-sm font-bold uppercase tracking-widest mb-12 pb-12 border-b border-white/10">
                        <time dateTime={toIsoDate(post.date)}>{post.dateLabel}</time>
                        <span>•</span>
                        <span>{post.readingTime}</span>
                        <span>•</span>
                        <span>{t.blog.by}</span>
                    </div>

                    {post.featuredImage && (
                        <div className="w-full aspect-video rounded-3xl overflow-hidden mb-12 relative group">
                            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10"></div>
                            <Image
                                src={post.featuredImage}
                                alt={post.title}
                                fill
                                priority
                                sizes="(max-width: 896px) 100vw, 896px"
                                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                        </div>
                    )}

                    <div lang={post.lang} className="blog-body mb-4" dangerouslySetInnerHTML={{ __html: post.content }}></div>
                </div>

                {/* Related articles + service links (internal linking) */}
                <section aria-labelledby="related-heading" className="mb-16">
                    <h2 id="related-heading" className="text-2xl font-bold mb-6">{t.blog.related}</h2>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {getRelatedPosts(post.slug, 3, lang).map((related) => (
                            <li key={related.slug}>
                                <Link
                                    href={`/blog/${related.slug}`}
                                    className="block h-full glass rounded-2xl border border-white/5 p-5 hover:border-primary-light/30 transition-colors"
                                >
                                    <span className="block text-xs font-bold uppercase tracking-widest text-primary-light mb-2">{related.category}</span>
                                    <span className="block font-semibold text-white/90 leading-snug">{related.title}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 text-white/50 text-sm leading-relaxed">
                        {t.blog.help_before}{' '}
                        <Link href="/next-horizon" className="text-primary-light underline underline-offset-2 hover:text-white">{t.blog.help_platform}</Link>
                        {' '}{t.blog.help_middle}{' '}
                        {serviceAreas.map((area, i) => (
                            <React.Fragment key={area.id}>
                                {i > 0 && (i === serviceAreas.length - 1 ? t.blog.help_or : ', ')}
                                <Link href={`/service-areas/${area.id}`} className="text-primary-light underline underline-offset-2 hover:text-white">{area.name}</Link>
                            </React.Fragment>
                        ))}
                        .
                    </p>
                </section>

                <div className="relative isolate">
                <LiquidBackdrop variant="section" />
                <div className="liquid-glass p-8 md:p-12 mb-16 text-center">
                    <h3 className="text-2xl font-bold mb-6">{t.blog.newsletter_title}</h3>
                    {submitted ? (
                        <div className="animate-fade-in">
                            <p className="text-primary-light font-bold mb-2">{t.blog.thanks}</p>
                            <button onClick={() => setSubmitted(false)} className="text-white/40 text-xs hover:text-white underline">
                                {t.blog.send_another}
                            </button>
                        </div>
                    ) : (
                        <form className="max-w-md mx-auto space-y-4" onSubmit={handleNewsletterSubmit}>
                            <Honeypot value={honeypot} onChange={setHoneypot} />
                            <TurnstileWidget ref={turnstileRef} onToken={setTurnstileToken} />
                            <input
                                type="text"
                                placeholder={t.blog.newsletter_name}
                                value={newsletterData.name}
                                onChange={(e) => { setNewsletterData(prev => ({ ...prev, name: sanitizePersonName(e.target.value) })); setNewsletterError(''); }}
                                required
                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary-light transition-colors text-white"
                            />
                            <input
                                type="email"
                                placeholder={t.blog.newsletter_email}
                                value={newsletterData.email}
                                onChange={(e) => { setNewsletterData(prev => ({ ...prev, email: e.target.value })); setNewsletterError(''); }}
                                required
                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary-light transition-colors text-white"
                            />
                            {newsletterError && <p role="alert" className="text-accent text-sm font-bold text-left px-1">{newsletterError}</p>}
                            <div className="flex flex-col gap-2 text-left">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/50 px-1">{t.contact.label_preferred_language}</label>
                                <select
                                    name="preferredLanguage"
                                    value={newsletterData.preferredLanguage}
                                    onChange={(e) => setNewsletterData(prev => ({ ...prev, preferredLanguage: e.target.value as 'en' | 'es' }))}
                                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary-light transition-colors text-white"
                                >
                                    <option value="en" className="bg-primary">English</option>
                                    <option value="es" className="bg-primary">Español</option>
                                </select>
                            </div>
                            <NewsletterConsentField checked={consentChecked} onChange={(c) => { setConsentChecked(c); if (c) setConsentError(false); }} showError={consentError} />
                            <MagnetizeButton type="submit" className="w-full px-8 py-4 bg-primary text-white rounded-xl font-bold hover:bg-secondary transition-colors border-none h-auto">
                                {t.blog.newsletter_cta}
                            </MagnetizeButton>
                        </form>
                    )}
                </div>
                </div>

                <div className="text-center">
                    <h3 className="text-2xl font-bold mb-8">{t.blog.cta_title}</h3>
                    <MagnetizeButton
                        onClick={handleBookConsultation}
                        className="px-8 py-4 bg-primary-light text-white font-bold rounded-full hover:bg-secondary hover:scale-105 transition-all shadow-lg shadow-primary-light/20 border-none h-auto"
                    >
                        {t.blog.cta_button}
                    </MagnetizeButton>
                </div>
            </div>
        </div>
    );
};

export default BlogPost;
