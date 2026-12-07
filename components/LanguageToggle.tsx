"use client";

import React, { useRef, useState } from 'react';
import { useLanguage, type Language } from '../context/LanguageContext';

// EN/ES switch built from the XTEK mark. The two halves of the X turn half a turn and trade places
// (the blue half ends on the other side), the label rolls from EN to ES, and the page content fades
// out and back in around the change. With "reduce motion" on, it switches instantly.

const FADE_MS = 170;

const LanguageToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
    const { lang, setLang } = useLanguage();
    const next: Language = lang === 'en' ? 'es' : 'en';
    // Each click adds half a turn, so the X keeps turning the same way instead of snapping back.
    const [turns, setTurns] = useState(0);
    const busy = useRef(false);

    const onClick = () => {
        if (busy.current) return;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setTurns((n) => n + 1);
        const main = document.querySelector('main');
        if (reduceMotion || !main) {
            setLang(next);
            return;
        }
        busy.current = true;
        main.classList.add('lang-fade-out');
        window.setTimeout(() => {
            setLang(next);
            // A timer rather than requestAnimationFrame: rAF does not run in background tabs, which
            // would leave the page faded out. The short delay lets React paint the new language first.
            window.setTimeout(() => {
                document.querySelectorAll('main.lang-fade-out').forEach((el) => el.classList.remove('lang-fade-out'));
                busy.current = false;
            }, 40);
        }, FADE_MS);
    };

    const label = lang === 'en' ? 'Cambiar a español' : 'Switch to English';

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            title={label}
            className={`lang-toggle group inline-flex items-center gap-2 h-10 pl-2 pr-3 rounded-full border border-white/15 bg-white/5 backdrop-blur-md hover:border-accent/50 hover:bg-white/10 transition-colors ${className}`}
        >
            <svg
                viewBox="0 0 256 256"
                aria-hidden="true"
                // Switching between two identical animations restarts the split on every click.
                className={`lang-toggle-x w-6 h-6 ${turns === 0 ? '' : turns % 2 ? 'lang-split-a' : 'lang-split-b'}`}
                style={{ transform: `rotate(${turns * 180}deg)` }}
            >
                <path className="lang-toggle-left" d="M28 40H84L144 128L84 216H28L88 128Z" fill="#057BA3" />
                <path className="lang-toggle-right" d="M228 40H172L112 128L172 216H228L168 128Z" fill="#FFFFFF" />
            </svg>
            <span className="relative h-5 w-6 overflow-hidden text-sm font-bold tracking-wider text-white" aria-hidden="true">
                <span
                    className="lang-toggle-labels absolute inset-x-0 top-0 flex flex-col"
                    style={{ transform: `translateY(${lang === 'es' ? '-50%' : '0'})` }}
                >
                    <span className="h-5 leading-5">EN</span>
                    <span className="h-5 leading-5 text-accent">ES</span>
                </span>
            </span>
        </button>
    );
};

export default LanguageToggle;
