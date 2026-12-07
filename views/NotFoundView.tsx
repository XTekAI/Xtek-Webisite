"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Briefcase, Layers, MapPin, Newspaper, Sparkles } from 'lucide-react';
import LiquidBackdrop from '../components/LiquidBackdrop';
import CtaButton from '../components/CtaButton';
import { useLanguage } from '../context/LanguageContext';

const REDIRECT_SECONDS = 15;

const LINKS = [
    { href: '/#services', icon: Layers, en: ['Services', 'What we build for your business'], es: ['Servicios', 'Lo que construimos para tu negocio'] },
    { href: '/solutions', icon: Sparkles, en: ['Solutions', 'AI receptionist, booking, follow-up and more'], es: ['Soluciones', 'Recepcionista con IA, reservas, seguimiento y más'] },
    { href: '/industries', icon: Briefcase, en: ['Industries', 'Studios, shops, contractors and practices'], es: ['Industrias', 'Estudios, tiendas, contratistas y consultorios'] },
    { href: '/service-areas', icon: MapPin, en: ['Service areas', 'New Jersey, NYC, Philadelphia and nationwide'], es: ['Áreas de servicio', 'New Jersey, NYC, Filadelfia y todo el país'] },
    { href: '/blog', icon: Newspaper, en: ['Blog', 'Guides on AI automation for small businesses'], es: ['Blog', 'Guías de automatización con IA para pequeños negocios'] },
];

const COPY = {
    en: {
        kicker: 'Page not found', title: 'This page took a', accent: 'wrong turn',
        text: "The link may be old or the page may have moved. Our automations never miss a lead, so let's get you back on track.",
        home: 'Back to the home page', talk: 'Talk to us', paused: 'Automatic redirect paused.',
        taking: 'Taking you to the home page in', stay: 'stay here', nav: 'Popular pages', go: 'Go',
    },
    es: {
        kicker: 'Página no encontrada', title: 'Esta página tomó un', accent: 'camino equivocado',
        text: 'Puede que el enlace sea antiguo o que la página se haya movido. Nuestras automatizaciones nunca pierden un cliente potencial, así que te ayudamos a volver al camino.',
        home: 'Volver al inicio', talk: 'Habla con nosotros', paused: 'Redirección automática en pausa.',
        taking: 'Te llevamos al inicio en', stay: 'quedarme aquí', nav: 'Páginas populares', go: 'Ir',
    },
};

/** Branded 404: explains what happened, offers the main sections and returns to the home page on its own. */
const NotFoundView: React.FC = () => {
    const router = useRouter();
    const { lang } = useLanguage();
    const c = COPY[lang];
    const [seconds, setSeconds] = useState(REDIRECT_SECONDS);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused) return;
        if (seconds <= 0) {
            router.replace('/');
            return;
        }
        const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
        return () => clearTimeout(id);
    }, [seconds, paused, router]);

    return (
        <div className="relative isolate min-h-[100svh] pt-32 pb-24 px-6 max-w-6xl mx-auto flex flex-col items-center justify-center text-center">
            <LiquidBackdrop />

            <div className="relative mb-8 select-none" aria-hidden="true">
                <span className="block text-[9rem] md:text-[13rem] font-bold leading-none gradient-text tracking-tight">404</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/favicon.svg" alt="" width={72} height={72} className="absolute -top-2 -right-6 md:-right-10 w-14 md:w-20 h-auto animate-float drop-shadow-[0_0_25px_rgba(5,123,163,0.6)]" />
            </div>

            <p className="text-sm font-semibold tracking-wider text-primary-light uppercase mb-4">{c.kicker}</p>
            <h1 className="text-3xl md:text-5xl font-bold mb-5 max-w-3xl leading-tight">
                {c.title}{' '}
                <span className="font-serif italic font-medium text-accent">{c.accent}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed">
                {c.text}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
                <CtaButton href="/">{c.home}</CtaButton>
                <CtaButton href="/#contact" variant="secondary">{c.talk}</CtaButton>
            </div>

            <p className="text-sm text-white/50 mb-16" aria-live="polite">
                {paused ? (
                    c.paused
                ) : (
                    <>
                        {c.taking} <span className="font-bold text-accent">{seconds}</span> s ·{' '}
                        <button type="button" onClick={() => setPaused(true)} className="underline underline-offset-2 hover:text-accent">
                            {c.stay}
                        </button>
                    </>
                )}
            </p>

            <nav aria-label={c.nav} className="w-full grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {LINKS.map(({ href, icon: Icon, ...copy }) => {
                    const [label, text] = copy[lang];
                    return (
                    <Link key={href} href={href} className="liquid-glass p-6 text-left group">
                        <Icon className="w-6 h-6 text-primary-light mb-3" />
                        <span className="block font-semibold mb-1 group-hover:text-accent transition-colors">{label}</span>
                        <span className="block text-sm text-white/55 mb-3">{text}</span>
                        <span className="text-xs text-primary-light inline-flex items-center gap-1">
                            {c.go} <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                    </Link>
                    );
                })}
            </nav>
        </div>
    );
};

export default NotFoundView;
