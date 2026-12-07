"use client";

import React, { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { translations } from '../translations';
import { counterpartPath, fixedLanguageFor } from '../lib/languagePaths';

export type Language = 'en' | 'es';
export type Page = 'home' | 'stories' | 'blog';

export interface LanguageContextType {
    lang: Language;
    setLang: (lang: Language) => void;
    page: Page;
    setPage: (page: Page) => void;
    t: typeof translations.en;
    activeBlog: string | null;
    setActiveBlog: (id: string | null) => void;
    isLandingMode: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// The landing variant is chosen from the browser URL, which the server can't
// see. useSyncExternalStore renders the server value (false) while hydrating
// and then switches, instead of throwing a hydration mismatch (React #418).
const subscribeToNothing = () => () => { };
const getIsLandingMode = () =>
    window.location.hostname === 'landing.xtekai.com' ||
    window.location.hostname === 'landing.localhost' ||
    window.location.search.includes('mode=landing');
const getServerIsLandingMode = () => false;

// The visitor's language choice. It is a site preference kept in the browser (localStorage), not a
// tracking cookie, so it needs no consent. Until the visitor chooses, the browser's language decides.
// The server always renders English; the saved choice applies right after hydration.
const STORAGE_KEY = 'xtek-lang';
const CHANGE_EVENT = 'xtek-lang-change';

const subscribeToLanguage = (onChange: () => void) => {
    window.addEventListener('storage', onChange);
    window.addEventListener(CHANGE_EVENT, onChange);
    return () => {
        window.removeEventListener('storage', onChange);
        window.removeEventListener(CHANGE_EVENT, onChange);
    };
};
const getPreferredLanguage = (): Language => {
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === 'en' || saved === 'es') return saved;
    } catch {
        // Storage blocked (private mode, strict settings): fall back to the browser language.
    }
    return (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';
};
const getServerLanguage = (): Language => 'en';

function savePreferredLanguage(lang: Language) {
    try {
        window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
        // Not saved; the choice still applies until the page is closed.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
}

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
    return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [page, setPage] = useState<Page>('home');
    const [activeBlog, setActiveBlog] = useState<string | null>(null);
    const pathname = usePathname() ?? '/';
    const router = useRouter();

    const isLandingMode = useSyncExternalStore(subscribeToNothing, getIsLandingMode, getServerIsLandingMode);
    const preferred = useSyncExternalStore(subscribeToLanguage, getPreferredLanguage, getServerLanguage);

    // Pages with one URL per language (FAQ, legal) and the ad landing keep their own language.
    const lang: Language = isLandingMode ? 'en' : fixedLanguageFor(pathname) ?? preferred;

    const setLang = useCallback(
        (next: Language) => {
            savePreferredLanguage(next);
            const other = counterpartPath(pathname, next);
            if (other && other !== pathname) router.push(other);
        },
        [pathname, router],
    );

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const value = {
        lang,
        setLang,
        page,
        setPage,
        t: translations[lang],
        activeBlog,
        setActiveBlog,
        isLandingMode
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};
