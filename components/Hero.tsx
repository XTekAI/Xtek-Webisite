"use client";

import React, { lazy, Suspense } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { handleSmoothScroll } from '../lib/utils';
import { MagnetizeButton } from './ui/magnetize-button';
import NeuralBackground from './ui/flow-field-background';

const Hero: React.FC = () => {
  const { t, lang, isLandingMode } = useLanguage();
  const heroContent = isLandingMode ? t.landing.hero : t.hero;

  return (
    <section id="hero" className={`relative min-h-[100svh] flex items-center overflow-hidden ${isLandingMode ? 'pt-40' : 'pt-20'}`}>
      {/* Dynamic Background with Shooting Stars */}
      <div className="absolute inset-0 z-0">
        <NeuralBackground
          color="#A7566A"
          trailOpacity={0.15}
          speed={0.6}
          particleCount={400}
        />
      </div>

      {/* Overlay gradient to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary z-0 pointer-events-none"></div>

      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto text-center relative z-10 px-5 md:px-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary-light text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest mb-8 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-light opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-light"></span>
          </span>
          {heroContent.badge}
        </div>

        {/* Brand mix rule: Inter Bold headline + the key phrase in Playfair Display italic (coral on dark). */}
        <h1 className="max-w-5xl mx-auto text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-8 md:animate-fade-in-up md:[animation-delay:200ms] !text-white">
          {heroContent.title_part1}{' '}
          <span className="font-serif italic font-medium text-accent">{heroContent.title_part2}</span>
        </h1>

        <p className="max-w-3xl mx-auto text-xl md:text-2xl text-white/70 mb-12 animate-fade-in-up [animation-delay:400ms]">
          {heroContent.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:600ms]">
          <MagnetizeButton
            onClick={(e) => handleSmoothScroll(e, 'contact')}
            className="w-full sm:w-auto px-8 py-4 bg-primary-light text-white font-bold rounded-full hover:bg-secondary hover:scale-105 transition-all shadow-lg shadow-primary-light/20 flex items-center justify-center gap-2 border-none h-auto"
          >
            {heroContent.cta_primary}
          </MagnetizeButton>
          <a
            href="#services"
            onClick={(e) => handleSmoothScroll(e, 'services')}
            className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white font-bold rounded-full border border-white/10 hover:bg-secondary hover:border-secondary transition-all"
          >
            {heroContent.cta_secondary}
          </a>
        </div>

        {/* Floating Visual Element (Abstract AI Representation) */}
        <div className="mt-20 relative mx-auto max-w-5xl animate-float">
          {/* TEST option A: real client websites we built, playing inside phones (replaces the stock photo). */}
          <div className="glass rounded-3xl aspect-square sm:aspect-video overflow-hidden shadow-2xl relative bg-gradient-to-br from-primary via-[#04293a] to-[#2a1d2b]">
            <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-light/25 blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -right-16 w-96 h-96 rounded-full bg-secondary/25 blur-3xl pointer-events-none"></div>
            <div className="absolute inset-0 flex items-start sm:items-center justify-center gap-3 sm:gap-6 md:gap-10 pt-10 sm:pt-0 sm:pb-16 px-4">
              {[
                { src: 'yoja-site', name: 'Yoja Hair Lounge', side: true },
                { src: 'inked-city-site', name: 'Inked City', side: false },
                { src: 'zambranos-site', name: "Zambrano's", side: true },
              ].map((v) => (
                <figure key={v.src} className={`relative shrink-0 ${v.side ? 'w-[26%] sm:w-[19%] translate-y-6 opacity-90' : 'w-[32%] sm:w-[23%] z-10'}`}>
                  <div className="rounded-[1.4rem] md:rounded-[2rem] p-1 md:p-1.5 bg-black/80 border border-white/15 shadow-2xl shadow-black/50">
                    <video
                      className="w-full aspect-[480/934] object-cover rounded-[1.15rem] md:rounded-[1.6rem] bg-black"
                      src={`/landing/${v.src}.mp4`}
                      poster={`/landing/${v.src}.jpg`}
                      autoPlay muted loop playsInline preload="metadata"
                      aria-label={v.name}
                    />
                  </div>
                  <figcaption className="mt-2 text-center text-[10px] md:text-xs text-white/60 font-medium">{v.name}</figcaption>
                </figure>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary to-transparent z-10 pointer-events-none"></div>
            <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 z-20 text-left">
              <div className="flex items-center gap-2 text-primary-light mb-2">
                <div className="w-8 h-1 bg-primary-light"></div>
                <span className="text-xs md:text-sm font-bold tracking-widest uppercase">{lang === 'es' ? 'Trabajo real' : 'Real work'}</span>
              </div>
              <p className="text-xl md:text-3xl font-bold">
                {lang === 'es' ? <>Webs que hicimos para <span className="font-serif italic font-normal text-secondary">negocios locales</span></> : <>Websites we built for <span className="font-serif italic font-normal text-secondary">local businesses</span></>}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
