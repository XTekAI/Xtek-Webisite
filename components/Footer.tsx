"use client";

import Link from 'next/link';
import { useRouter, usePathname, redirect } from 'next/navigation';

import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { LEGAL_PATHS } from '../content/legal';
import { handleSmoothScroll } from '../lib/utils';
import { SOCIAL_LINKS } from '../lib/seo';
import { openCookieSettings } from '../lib/consent';
import { homeHref } from '../lib/navigation';
import { services } from '../content/services';
import { serviceAreas } from '../content/service-areas';


const Footer: React.FC = () => {
  const { t, lang } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    if (pathname !== '/') {
      router.push('/');
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigation = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    if (pathname !== '/') {
      router.push(homeHref(targetId));
    } else {
      handleSmoothScroll(e as React.MouseEvent<HTMLAnchorElement>, targetId);
    }
  };

  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-1">
            <button onClick={scrollToTop} className="flex items-center gap-3 mb-6">
              <img src="/brand/xtek-horizontal-negativo.svg" alt="XTEK AI" width={164} height={50} className="h-11 w-auto" />
            </button>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              {t.footer.desc}
            </p>
            <div className="flex gap-4">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary-light transition-all cursor-pointer group"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 fill-current text-white/60 group-hover:text-white" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary-light transition-all cursor-pointer group"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 fill-none stroke-current text-white/60 group-hover:text-white" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary-light transition-all cursor-pointer group"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5 fill-current text-white/60 group-hover:text-white" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-bold mb-6 text-sm uppercase tracking-widest text-primary-light">{t.footer.col1_title}</h2>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link href="/about" className="hover:text-accent transition-colors">{t.footer.col1_item1}</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">{t.footer.col1_item2}</Link></li>
              <li><Link href="/#blog" onClick={(e) => handleNavigation(e, 'blog')} className="hover:text-accent transition-colors">{t.footer.col1_item3}</Link></li>
              <li><Link href="/products" className="hover:text-accent transition-colors">{t.nav.products}</Link></li>
              <li><Link href="/next-horizon" className="hover:text-accent transition-colors flex items-center gap-1.5">Next Horizon <svg className="w-3 h-3 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg></Link></li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold mb-6 text-sm uppercase tracking-widest text-primary-light">{t.footer.col2_title}</h2>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link href="/#contact" onClick={(e) => handleNavigation(e, 'contact')} className="hover:text-accent transition-colors">{t.footer.col2_item1}</Link></li>
              <li><Link href="/#contact" onClick={(e) => handleNavigation(e, 'contact')} className="hover:text-accent transition-colors">{t.footer.col2_item3}</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold mb-6 text-sm uppercase tracking-widest text-primary-light">{t.footer.contact_title}</h2>
            <ul className="space-y-4 text-sm text-white/60">
              <li>
                <a
                  href="mailto:tekmanager@xtekai.com?subject=Inquiry from Xtek AI Website&body=Hello Xtek AI Team,%0D%0A%0D%0AI would like to learn more about your services.%0D%0A%0D%0AName:%0D%0ACompany:%0D%0APhone:"
                  className="hover:text-accent transition-colors flex flex-col"
                >
                  <span className="text-[10px] uppercase tracking-wider text-white/30">{t.footer.email_label}</span>
                  tekmanager@xtekai.com
                </a>
              </li>
              <li>
                <a href="tel:6099126800" className="hover:text-accent transition-colors flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-white/30">{t.footer.phone_label}</span>
                  609 912 6800
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold mb-6 text-sm uppercase tracking-widest text-primary-light">{t.footer.col3_title}</h2>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link href={LEGAL_PATHS[lang].terms} className="hover:text-accent transition-colors">{t.footer.col3_item1}</Link></li>
              <li><Link href={LEGAL_PATHS[lang].sms} className="hover:text-accent transition-colors">{t.footer.sms_terms}</Link></li>
              <li><Link href={LEGAL_PATHS[lang].privacy} className="hover:text-accent transition-colors">{t.footer.col3_item2}</Link></li>
              <li><Link href={`${LEGAL_PATHS[lang].privacy}#cookies`} className="hover:text-accent transition-colors">{t.footer.col3_item3}</Link></li>
              <li><button type="button" onClick={openCookieSettings} className="hover:text-accent transition-colors text-left">{t.footer.privacy_choices}</button></li>
            </ul>
          </div>
        </div>

        {/* One link per service page (internal linking for SEO) */}
        <nav aria-label={t.nav.services} className="pb-10 mb-8 border-t border-white/5 pt-8">
          <h2 className="font-bold mb-5 text-sm uppercase tracking-widest text-primary-light">{t.nav.services}</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1 text-sm text-white/60">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="block py-2 hover:text-accent transition-colors">{s[lang].name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* One link per service-area page, so every page of the site points to them (internal linking for SEO). */}
        <nav aria-label={t.nav.areas_heading} className="pb-10 mb-8 border-t border-white/5 pt-8">
          <h2 className="font-bold mb-5 text-sm uppercase tracking-widest text-primary-light">{t.nav.areas_heading}</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1 text-sm text-white/60">
            {serviceAreas.map((a) => (
              <li key={a.id}>
                <Link href={`/service-areas/${a.id}`} className="block py-2 hover:text-accent transition-colors">
                  {lang === 'es' ? `Automatización con IA en ${a.name}` : `AI automation in ${a.name}`}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} XTEK AI Agency. {t.footer.rights}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-white/30 text-xs">{t.footer.tagline1}</span>
            <div className="w-1.5 h-1.5 rounded-full bg-primary-light"></div>
            <span className="text-white/30 text-xs font-serif italic">{t.footer.tagline2}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
