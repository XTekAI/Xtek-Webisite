"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Handshake, Search, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FounderPortrait from './FounderPortrait';
import { FOUNDER } from '../lib/seo';

// Home "Who we are" section. The full story lives on /about. No invented figures and no stock photos
// posing as the team (Google spam policies + brand rules).
const AboutUs: React.FC = () => {
  const { t, lang } = useLanguage();
  const points = [
    { icon: <Search className="w-5 h-5" />, title: t.about.point1_title, text: t.about.point1_text },
    { icon: <Wrench className="w-5 h-5" />, title: t.about.point2_title, text: t.about.point2_text },
    { icon: <Handshake className="w-5 h-5" />, title: t.about.point3_title, text: t.about.point3_text },
  ];
  return (
    <section id="about" className="py-24 md:py-32 px-6 relative overflow-hidden bg-primary/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        <div>
          <span className="text-sm font-bold text-secondary uppercase tracking-widest mb-6 inline-block">
            {t.about.badge}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            {t.about.title} <span className="italic font-serif text-primary-light">{t.about.title_italic}</span>
          </h2>
          <div className="space-y-6 text-xl text-white/60 leading-relaxed">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
          <Link href="/about" className="mt-10 inline-flex items-center gap-2 text-primary-light font-semibold hover:text-accent transition-colors">
            {t.about.cta} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <figure className="w-full max-w-md mx-auto">
          <FounderPortrait className="aspect-[4/5] rounded-2xl" sizes="(max-width: 1024px) 90vw, 448px" />
          <figcaption className="mt-5 flex flex-wrap justify-between gap-2 text-sm">
            <span className="font-semibold text-white">{FOUNDER.name}</span>
            <span className="text-white/60">{lang === 'es' ? 'Fundador y CEO' : 'Founder & CEO'}</span>
          </figcaption>
        </figure>

        <ol className="lg:col-span-2 grid md:grid-cols-3 gap-5">
          {points.map((p, i) => (
            <li key={i} className="glass rounded-3xl p-6 border border-white/10 flex gap-4">
              <span className="w-11 h-11 shrink-0 rounded-2xl bg-primary-light/20 text-primary-light flex items-center justify-center">{p.icon}</span>
              <div>
                <h3 className="text-xl font-semibold !text-white mb-1">{p.title}</h3>
                <p className="text-white/60 leading-relaxed">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default AboutUs;
