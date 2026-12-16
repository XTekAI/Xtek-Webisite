"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { serviceByHomeIndex } from '../content/services';
import { saveServicesReturn, takeServicesReturn } from '../lib/serviceReturn';

// TEST (branch prueba-servicios-negativo): services as full-screen panels that stack on scroll and
// flip between dark ("negative") and light ("positive"), inspired by a process section we liked.
// Pure CSS `position: sticky`: no GSAP pin, so no pin-spacer, no jump math and no overlapping cards.

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

const ICONS: React.ReactNode[] = [
  <path key="0" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
  <path key="1" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
  <path key="2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />,
  <path key="3" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />,
  <path key="4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />,
  <path key="5" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />,
  <path key="6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />,
];

type Panel = { title: string; desc: string; items: string[]; href: string; cta: string; isCustom?: boolean };

const ServicesNegative: React.FC = () => {
  const { t, lang } = useLanguage();
  const stackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  const s = t.services as any; // eslint-disable-line @typescript-eslint/no-explicit-any
  const panels: Panel[] = [1, 2, 3, 4, 5, 6].map((n) => ({
    title: s[`s${n}_title`],
    desc: s[`s${n}_desc`],
    items: s[`s${n}_items`],
    href: `/services/${serviceByHomeIndex(n)?.slug}`,
    cta: lang === 'es' ? 'Ver el servicio' : 'See the service',
  }));
  panels.push({ title: s.custom_title, desc: s.custom_desc, items: [], href: '#contact', cta: s.custom_cta, isCustom: true });
  const total = panels.length;

  // Which panel is on screen (for the side guide and the counter).
  useEffect(() => {
    const onScroll = () => {
      const stack = stackRef.current, sec = sectionRef.current;
      if (!stack || !sec) return;
      const top = stack.getBoundingClientRect().top;
      const h = window.innerHeight;
      setActive(Math.max(0, Math.min(total - 1, Math.round(-top / h))));
      const r = sec.getBoundingClientRect();
      setInView(top < h * 0.5 && r.bottom > h * 0.5);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [total]);

  const goTo = (i: number, behavior: ScrollBehavior = 'smooth') => {
    const stack = stackRef.current;
    if (!stack) return;
    const y = stack.getBoundingClientRect().top + window.scrollY + i * window.innerHeight;
    window.scrollTo({ top: y, behavior });
  };

  // Back from a service page: return to the panel the visitor left from.
  useEffect(() => {
    const i = takeServicesReturn();
    if (i === null) return;
    const id = setTimeout(() => {
      const stack = stackRef.current;
      if (stack) window.scrollTo({ top: stack.getBoundingClientRect().top + window.scrollY + i * window.innerHeight, behavior: 'instant' as ScrollBehavior });
    }, 60);
    return () => clearTimeout(id);
  }, []);

  const light = (i: number) => i % 2 === 0;

  return (
    <section id="services" ref={sectionRef} className="relative bg-primary">
      {/* Intro */}
      <div className="min-h-[70svh] flex flex-col items-center justify-center text-center px-6 pt-28 pb-20">
        <span className="text-xs md:text-sm font-bold text-secondary uppercase tracking-[0.35em] mb-6">{s.badge}</span>
        <h2 className="text-4xl md:text-7xl font-bold tracking-tight !text-white leading-[1.05] max-w-4xl">
          {s.title} <span className="font-serif italic font-normal text-secondary">{s.title_italic}</span>
        </h2>
        <p className="mt-6 text-base md:text-xl text-white/60 max-w-2xl">{s.description}</p>
      </div>

      {/* Stacked panels */}
      <div ref={stackRef} className="relative">
        {panels.map((p, i) => {
          const isLight = light(i);
          const fg = isLight ? 'text-primary' : 'text-white';
          const muted = isLight ? 'text-primary/60' : 'text-white/60';
          const line = isLight ? 'border-primary/15' : 'border-white/15';
          return (
            <article
              key={i}
              className={`sticky top-0 h-[100svh] overflow-hidden ${isLight ? 'bg-[#F4F1EE]' : 'bg-primary'} ${fg}`}
              style={{ zIndex: 10 + i }}
              aria-label={p.title}
            >
              <div className="h-full max-w-7xl mx-auto px-5 md:px-10 pt-24 md:pt-28 pb-24 md:pb-10 flex flex-col">
                {/* Top bar */}
                <div className={`flex justify-between items-center text-[11px] md:text-xs font-bold uppercase tracking-[0.3em] pb-3 border-b ${line}`}>
                  <span>Xtek AI</span>
                  <span>{p.isCustom ? (lang === 'es' ? 'A tu medida' : 'Custom') : `${lang === 'es' ? 'Servicio' : 'Service'} ${String(i + 1).padStart(2, '0')} / 06`}</span>
                </div>

                {/* Centerpiece: big numeral with the icon on top */}
                <div className="relative flex-1 flex items-center justify-center min-h-0">
                  <span
                    aria-hidden
                    className={`font-serif italic leading-none select-none tracking-tighter ${isLight ? 'text-primary' : 'text-white'}`}
                    style={{ fontSize: 'clamp(8rem, min(38svh, 60vw), 24rem)' }}
                  >
                    {p.isCustom ? '+' : ROMAN[i]}
                  </span>
                  <div className={`absolute w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center shadow-2xl ring-4 md:ring-8 ${isLight ? 'bg-secondary text-white ring-[#F4F1EE]' : 'bg-secondary text-white ring-primary'}`}>
                    <svg className="w-8 h-8 md:w-11 md:h-11" fill="none" viewBox="0 0 24 24" stroke="currentColor">{ICONS[i]}</svg>
                  </div>
                </div>

                {/* Bottom: title, text, link */}
                <div className={`pt-4 md:pt-6 border-t ${line} flex flex-col gap-4`}>
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-2xl md:text-5xl font-bold tracking-tight leading-tight uppercase ${isLight ? '!text-primary' : '!text-white'}`}>{p.title}</h3>
                    <p className={`mt-2 md:mt-3 text-sm md:text-lg ${muted} max-w-3xl line-clamp-3 md:line-clamp-none`}>{p.desc}</p>
                    {p.items.length > 0 && (
                      <ul className="hidden md:flex flex-wrap gap-2 mt-4">
                        {p.items.map((it) => (
                          <li key={it} className={`text-sm px-3 py-1 rounded-full border ${line}`}>{it}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {p.isCustom ? (
                    <a href="#contact" className="self-start shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-white font-semibold hover:bg-secondary/90 transition-colors">
                      {p.cta} <span aria-hidden>→</span>
                    </a>
                  ) : (
                    <Link
                      href={p.href}
                      onClick={() => saveServicesReturn(i)}
                      className={`self-start shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full border font-semibold transition-colors ${isLight ? 'border-primary hover:bg-primary hover:!text-white' : 'border-white hover:bg-white hover:!text-primary'}`}
                    >
                      {p.cta} <span aria-hidden>+</span>
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Side guide I–VII: inverts itself over light and dark panels */}
      <nav
        aria-label={lang === 'es' ? 'Servicios' : 'Services'}
        className={`fixed right-6 top-1/2 -translate-y-1/2 z-[60] hidden md:flex flex-col items-center gap-2 transition-opacity duration-300 ${inView ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        {panels.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={p.title}
            aria-current={active === i}
            className={`w-7 h-7 md:w-9 md:h-9 rounded-full border text-[9px] md:text-[10px] font-bold flex items-center justify-center transition-all duration-300 ${light(active) ? 'border-primary text-primary' : 'border-white text-white'} ${active === i ? (light(active) ? 'bg-primary !text-white scale-110' : 'bg-white !text-primary scale-110') : 'opacity-50 hover:opacity-100'}`}
          >
            {p.isCustom ? '+' : ROMAN[i]}
          </button>
        ))}
      </nav>
    </section>
  );
};

export default ServicesNegative;
