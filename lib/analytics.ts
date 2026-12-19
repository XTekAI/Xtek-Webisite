// Google Analytics 4 helpers. Client-side only.
//
// GA itself is loaded by components/ThirdPartyScripts.tsx, according to the visitor's privacy choice
// (lib/consent.ts). trackEvent() never loads anything and never throws: if gtag is missing (opted out,
// blocked by an ad blocker, not loaded yet, bot), the event is simply dropped.
//
// PRIVACY RULE: never pass personal data in params — no name, email, phone or business name.
// Only fixed codes (form ids, step names, option values) and page paths.
// Don't name a param `language`: gtag reads it as the browser-language field and drops it. Use site_language.

export const GA_ID = 'G-29BT1LZTS0';

/** The only hosts whose visits count in the GA4 reports. */
const PRODUCTION_HOSTS = ['www.xtekai.com', 'xtekai.com', 'landing.xtekai.com', 'blog.xtekai.com'];

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
    }
}

/** localhost, LAN testing and Vercel previews: their events go to DebugView, not to the reports. */
export function isDebugHost(): boolean {
    if (typeof window === 'undefined') return false;
    return !PRODUCTION_HOSTS.includes(window.location.hostname);
}

/** Headless / automated browsers (Puppeteer, Playwright, Selenium) announce themselves with navigator.webdriver. */
export function isAutomatedBrowser(): boolean {
    if (typeof navigator === 'undefined') return false;
    return (navigator as Navigator & { webdriver?: boolean }).webdriver === true;
}

export function trackEvent(name: string, params: GtagParams = {}): void {
    try {
        if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
        const clean: GtagParams = {};
        for (const [key, value] of Object.entries(params)) if (value !== undefined && value !== '') clean[key] = value;
        // debug_mode only outside production: any value (even false) would turn it on.
        if (isDebugHost()) clean.debug_mode = true;
        window.gtag('event', name, clean);
    } catch {
        /* analytics must never break the page */
    }
}

/** Language of the page the visitor is on ('es' or 'en'). */
export function pageLanguage(): 'es' | 'en' {
    if (typeof document === 'undefined') return 'en';
    // Pages with a fixed language (Spanish landing, /es/ legal pages) win over the site toggle.
    const path = window.location.pathname;
    if (path.startsWith('/auditoria-gratis') || path.startsWith('/es/') || path.startsWith('/legal/es/')) return 'es';
    if (path.startsWith('/free-audit')) return 'en';
    return document.documentElement.lang?.toLowerCase().startsWith('es') ? 'es' : 'en';
}
