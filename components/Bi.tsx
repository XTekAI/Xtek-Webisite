"use client";

import { useLanguage } from '../context/LanguageContext';

/**
 * Bilingual text for server-rendered pages: renders `en` or `es` following the language toggle.
 * The server HTML (what search engines read) is always the English text.
 */
export default function Bi({ en, es }: { en: string; es: string }) {
    const { lang } = useLanguage();
    return <>{lang === 'es' ? es : en}</>;
}
