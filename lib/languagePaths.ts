import { LEGAL_PATHS } from '../content/legal';
import { AUDIT_PATHS } from '../content/audit-landing';

export type SiteLanguage = 'en' | 'es';

/**
 * Pages that exist as two URLs, one per language (FAQ and legal pages). On these the URL decides the
 * language, and the language toggle moves to the other URL instead of translating in place.
 */
export const LANGUAGE_PAIRS: [en: string, es: string][] = [
    ['/faq', '/es/preguntas-frecuentes'],
    [LEGAL_PATHS.en.privacy, LEGAL_PATHS.es.privacy],
    [LEGAL_PATHS.en.terms, LEGAL_PATHS.es.terms],
    [LEGAL_PATHS.en.sms, LEGAL_PATHS.es.sms],
];

/** The language a URL is fixed to, or null when the page follows the visitor's choice. */
export function fixedLanguageFor(pathname: string): SiteLanguage | null {
    for (const [en, es] of LANGUAGE_PAIRS) {
        if (pathname === en) return 'en';
        if (pathname === es) return 'es';
    }
    // The ad funnel and its legal copies carry their own language (they never show the toggle).
    if (pathname === AUDIT_PATHS.es || pathname.startsWith('/legal/es/')) return 'es';
    if (pathname === AUDIT_PATHS.en || pathname.startsWith('/legal/')) return 'en';
    return null;
}

/** The same page in the other language, for pages that have one URL per language. */
export function counterpartPath(pathname: string, target: SiteLanguage): string | null {
    for (const [en, es] of LANGUAGE_PAIRS) {
        if (pathname === en || pathname === es) return target === 'en' ? en : es;
    }
    return null;
}
