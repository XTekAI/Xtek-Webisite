'use client';

// Generic sales presentation: one chapter on screen at a time, like a deck, with no way out to the
// main site. Arrows / wheel / swipe / the chapter bar move between chapters; each has its own #hash.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { LEGAL_PATHS } from '../content/legal';
import { openCookieSettings } from '../lib/consent';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
    ADDONS, CHAPTERS, CLOSE, CONTACT, FLOW, FLOW_COPY, GBP, GOOGLE_COPY, IDEAS, INTRO, KIOSIVA, LOYAL_CARDS, LOYALINK,
    PACKAGES, PACKAGES_COPY, PILLARS, PRODUCTS_COPY, REELS, REVIEWS, SITES, STEPS, UI, VIDEOS_COPY, VOICE_COPY, WEBS_COPY, type Lang,
} from '../content/portfolio';

const EASE = [0.22, 1, 0.36, 1] as const;
const SITE_ORIGIN = 'https://www.xtekai.com';

// Background light per chapter: three blurred orbs that drift to new colors/positions on each change.
const MOODS: [string, string, string][] = [
    ['#057BA3', '#A7566A', '#00384B'], ['#057BA3', '#0b5d7a', '#A7566A'], ['#0b5d7a', '#FF7A59', '#057BA3'],
    ['#057BA3', '#A7566A', '#0b5d7a'], ['#1a73e8', '#057BA3', '#34a853'], ['#A7566A', '#FF7A59', '#057BA3'],
    ['#057BA3', '#7fd3ff', '#A7566A'], ['#0b5d7a', '#057BA3', '#FF7A59'], ['#14B886', '#057BA3', '#A7566A'], ['#A7566A', '#057BA3', '#FF7A59'],
    ['#FF7A59', '#A7566A', '#057BA3'], ['#057BA3', '#A7566A', '#FF7A59'],
];
const ORB_POS = [
    [{ x: '-10%', y: '-10%' }, { x: '60%', y: '50%' }, { x: '20%', y: '70%' }],
    [{ x: '55%', y: '-15%' }, { x: '-5%', y: '45%' }, { x: '70%', y: '75%' }],
    [{ x: '10%', y: '55%' }, { x: '65%', y: '5%' }, { x: '35%', y: '-20%' }],
];

export default function PortfolioDeck() {
    const [lang, setLang] = useState<Lang>('es');
    const [idx, setIdx] = useState(0);
    const [dir, setDir] = useState(1);
    const idxRef = useRef(0);
    const lockRef = useRef(0);
    const scrollRef = useRef<HTMLDivElement>(null);
    const touchRef = useRef<{ x: number; y: number } | null>(null);
    const reduce = useReducedMotion();
    const t = useCallback((o: Record<Lang, string>) => o[lang], [lang]);

    const go = useCallback((n: number) => {
        const next = Math.max(0, Math.min(CHAPTERS.length - 1, n));
        if (next === idxRef.current) return;
        setDir(next > idxRef.current ? 1 : -1);
        idxRef.current = next;
        setIdx(next);
        history.replaceState(null, '', `#${CHAPTERS[next].id}`);
    }, []);

    // First load: chapter from the #hash, language from ?lang= or the browser.
    useEffect(() => {
        const q = new URLSearchParams(location.search).get('lang');
        const pick: Lang = q === 'en' || q === 'es' ? q : navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
        const at = CHAPTERS.findIndex((c) => c.id === location.hash.slice(1));
        const id = window.setTimeout(() => {
            setLang(pick);
            if (at > 0) { idxRef.current = at; setIdx(at); }
        }, 0);
        return () => window.clearTimeout(id);
    }, []);

    useEffect(() => { document.documentElement.lang = lang; }, [lang]);

    // Keyboard, wheel and swipe. The wheel first scrolls a tall chapter; at its edge it changes chapter.
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const tag = (e.target as HTMLElement)?.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA') return;
            if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey)) { e.preventDefault(); go(idxRef.current + 1); }
            if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(idxRef.current - 1); }
            if (e.key === 'Home') go(0);
            if (e.key === 'End') go(CHAPTERS.length - 1);
        };
        const onWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
            const el = scrollRef.current;
            if (el) {
                const down = e.deltaY > 0;
                const canScroll = down ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 2;
                if (canScroll) { lockRef.current = Date.now(); return; }
            }
            if (Math.abs(e.deltaY) < 20) return;
            const now = Date.now();
            if (now - lockRef.current < 900) return;
            lockRef.current = now;
            go(idxRef.current + (e.deltaY > 0 ? 1 : -1));
        };
        const onStart = (e: TouchEvent) => { touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
        const onEnd = (e: TouchEvent) => {
            const s = touchRef.current; touchRef.current = null;
            if (!s) return;
            const dx = e.changedTouches[0].clientX - s.x, dy = e.changedTouches[0].clientY - s.y;
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                // Rows that scroll sideways (reels, site picker) keep their own swipe.
                if ((e.target as HTMLElement)?.closest('[data-hscroll]')) return;
                go(idxRef.current + (dx < 0 ? 1 : -1));
            }
        };
        window.addEventListener('keydown', onKey);
        window.addEventListener('wheel', onWheel, { passive: true });
        window.addEventListener('touchstart', onStart, { passive: true });
        window.addEventListener('touchend', onEnd, { passive: true });
        return () => {
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('touchstart', onStart);
            window.removeEventListener('touchend', onEnd);
        };
    }, [go]);

    // The site-wide ElevenLabs call button never shows here: the voice chapter plays a sample instead.
    useEffect(() => {
        const el = document.querySelector('elevenlabs-convai') as HTMLElement | null;
        if (el) el.style.display = 'none';
        return () => { if (el) el.style.display = ''; };
    }, []);

    const mood = MOODS[idx % MOODS.length];
    const pos = ORB_POS[idx % ORB_POS.length];
    const variants = {
        enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * 60, filter: 'blur(8px)' }),
        center: { opacity: 1, x: 0, filter: 'blur(0px)' },
        exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * -60, filter: 'blur(8px)' }),
    };
    const id = CHAPTERS[idx].id;
    const last = CHAPTERS.length - 1;

    return (
        <div className="fixed inset-0 overflow-hidden bg-[#001c26] text-white select-none">
            {/* Background light */}
            <div className="pointer-events-none absolute inset-0" aria-hidden>
                {[0, 1, 2].map((k) => (
                    <motion.span
                        key={k}
                        className="absolute h-[60vmax] w-[60vmax] rounded-full opacity-40 blur-[120px]"
                        animate={{ backgroundColor: mood[k], left: pos[k].x, top: pos[k].y }}
                        transition={{ duration: reduce ? 0 : 1.6, ease: EASE }}
                    />
                ))}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,12,18,0.75))]" />
                <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />
            </div>

            {/* Top bar, Apple style: logo (not a link) · chapters · counter and language. The bottom stays free. */}
            <header className="absolute inset-x-0 top-0 z-30 bg-gradient-to-b from-[#001c26] via-[#001c26]/85 to-transparent">
                <div className="flex items-center justify-between gap-4 px-5 pb-2 pt-4 md:px-8 lg:pt-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brand/xtek-horizontal-negativo.svg" alt="Xtek AI" className="h-6 w-auto shrink-0 md:h-7" draggable={false} />
                    <nav className="liquid-glass hidden !rounded-full p-1 xl:flex" aria-label={lang === 'es' ? 'Capítulos' : 'Chapters'}>
                        {CHAPTERS.map((c, k) => (
                            <button key={c.id} onClick={() => go(k)} aria-current={k === idx ? 'step' : undefined}
                                className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-colors 2xl:px-3.5 ${k === idx ? 'text-[#00384B]' : 'text-white/60 hover:text-white'}`}>
                                {k === idx && <motion.span layoutId="chapter-pill" className="absolute inset-0 -z-10 rounded-full bg-white" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                                {t(c.label)}
                            </button>
                        ))}
                    </nav>
                    <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden font-mono text-xs tracking-widest text-white/55 sm:inline">
                            {String(idx + 1).padStart(2, '0')} / {String(CHAPTERS.length).padStart(2, '0')}
                        </span>
                        <div className="liquid-glass flex !rounded-full p-1 text-xs font-semibold" role="group" aria-label="Language">
                            {(['es', 'en'] as Lang[]).map((l) => (
                                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
                                    className={`relative z-10 rounded-full px-3 py-1.5 transition-colors ${lang === l ? 'bg-white text-[#00384B]' : 'text-white/70 hover:text-white'}`}>
                                    {l.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Phones, tablets and small laptops: current chapter with back / next */}
                <div className="flex items-center gap-3 px-5 pb-2 xl:hidden">
                    <NavBtn label={t(UI.prev)} onClick={() => go(idx - 1)} disabled={idx === 0} dir="prev" />
                    <span className="min-w-0 flex-1 truncate text-center text-sm font-semibold">{t(CHAPTERS[idx].label)}</span>
                    <NavBtn label={t(UI.next)} onClick={() => go(idx + 1)} disabled={idx === last} dir="next" />
                </div>
                <div className="h-[2px] bg-white/10">
                    <motion.div className="h-full bg-gradient-to-r from-[#057BA3] via-[#A7566A] to-[#FF7A59]"
                        animate={{ width: `${((idx + 1) / CHAPTERS.length) * 100}%` }} transition={{ duration: 0.6, ease: EASE }} />
                </div>
            </header>

            {/* Chapter */}
            <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.div
                    key={id}
                    ref={scrollRef}
                    custom={dir}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: reduce ? 0.15 : 0.45, ease: EASE }}
                    className="absolute inset-0 z-10 overflow-y-auto overscroll-contain [scrollbar-width:none]"
                >
                    <div className="mx-auto flex min-h-full w-full max-w-7xl items-center px-5 pb-10 pt-32 md:px-16 xl:pt-24 lg:pb-8">
                        <Chapter id={id} t={t} lang={lang} go={go} />
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* When a chapter is taller than the screen (mostly on phones), hint that there is more below */}
            <ScrollHint scrollRef={scrollRef} label={lang === 'es' ? 'Hay más abajo' : 'More below'} />

            {/* Desktop: quiet side arrows, so the bottom of the screen stays free */}
            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-20 hidden items-center justify-between px-4 xl:flex">
                <span className="pointer-events-auto"><NavBtn label={t(UI.prev)} onClick={() => go(idx - 1)} disabled={idx === 0} dir="prev" round /></span>
                <span className="pointer-events-auto"><NavBtn label={t(UI.next)} onClick={() => go(idx + 1)} disabled={idx === last} dir="next" round /></span>
            </div>
        </div>
    );
}

function ScrollHint({ scrollRef, label }: { scrollRef: React.RefObject<HTMLDivElement | null>; label: string }) {
    const [more, setMore] = useState(false);
    useEffect(() => {
        // The chapter element is replaced on every change, so check it on a light timer instead of binding listeners.
        const check = () => {
            const el = scrollRef.current;
            setMore(!!el && el.scrollHeight - el.clientHeight - el.scrollTop > 48);
        };
        const timer = window.setInterval(check, 300);
        return () => window.clearInterval(timer);
    }, [scrollRef]);
    return (
        <AnimatePresence>
            {more && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-28 items-end justify-center bg-gradient-to-t from-[#001c26] via-[#001c26]/70 to-transparent pb-5">
                    <button type="button" aria-label={label}
                        onClick={() => scrollRef.current?.scrollBy({ top: scrollRef.current.clientHeight * 0.7, behavior: 'smooth' })}
                        className="liquid-glass pointer-events-auto !rounded-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white/85">
                        <span className="relative z-10">{label}</span>
                        <motion.svg viewBox="0 0 20 20" className="relative z-10 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2}
                            animate={{ y: [0, 3, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>
                            <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                        </motion.svg>
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

function NavBtn({ label, onClick, disabled, dir, round }: { label: string; onClick: () => void; disabled: boolean; dir: 'prev' | 'next'; round?: boolean }) {
    return (
        <button onClick={onClick} disabled={disabled} aria-label={label}
            className={`relative z-10 grid shrink-0 place-items-center transition disabled:pointer-events-none disabled:opacity-0 ${round ? 'h-11 w-11 rounded-full border border-white/15 bg-white/5 backdrop-blur hover:bg-[#A7566A]' : `h-9 w-9 rounded-full ${dir === 'next' ? 'bg-[#A7566A]' : 'bg-white/10'}`}`}>
            <svg viewBox="0 0 24 24" className={`h-5 w-5 ${dir === 'prev' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth={2.2}><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
    );
}

type TFn = (o: Record<Lang, string>) => string;
type ChapterProps = { id: string; t: TFn; lang: Lang; go: (n: number) => void };

function Chapter(p: ChapterProps) {
    switch (p.id) {
        case 'inicio': return <Intro {...p} />;
        case 'que-hacemos': return <Pillars {...p} />;
        case 'proceso': return <Process {...p} />;
        case 'webs': return <Webs {...p} />;
        case 'google': return <Google {...p} />;
        case 'videos': return <Videos {...p} />;
        case 'voz': return <Voice {...p} />;
        case 'automatizacion': return <Flow {...p} />;
        case 'productos': return <Products {...p} />;
        case 'resenas': return <Reviews {...p} />;
        case 'paquetes': return <Packages {...p} />;
        default: return <Close {...p} />;
    }
}

// ── Shared pieces ──────────────────────────────────────────────────────────

const rise = (d = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d, ease: EASE },
});

/** Headline: every line but the last in Inter, the last in Playfair italic. */
// Chapters whose background is mostly coral use a rose accent so the italic line doesn't blend in.
const ROSE = '#F7A8C4';

function Headline({ lines, className = '', size = 'lg', accent }: { lines: string[]; className?: string; size?: 'md' | 'lg' | 'xl'; accent?: string }) {
    const cls = size === 'xl' ? 'text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[5.4rem]'
        : size === 'md' ? 'text-[2rem] leading-[1.05] sm:text-4xl lg:text-5xl'
        : 'text-[2.1rem] leading-[1.05] sm:text-5xl lg:text-6xl';
    return (
        <h2 className={`${cls} font-bold tracking-tight ${className}`}>
            {lines.map((l, k) => (
                <span key={k} className="block overflow-hidden pb-[0.08em]">
                    <motion.span className={`block ${k === lines.length - 1 ? 'font-serif font-medium italic text-[#FF9C80]' : ''}`}
                        style={k === lines.length - 1 && accent ? { color: accent } : undefined}
                        initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1 + k * 0.09, ease: EASE }}>
                        {l}
                    </motion.span>
                </span>
            ))}
        </h2>
    );
}

function Sub({ children, d = 0.35 }: { children: React.ReactNode; d?: number }) {
    return <motion.p {...rise(d)} className="mt-5 max-w-xl text-base text-white/70 md:text-lg">{children}</motion.p>;
}

function Phone({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`relative rounded-[2.6rem] border border-white/20 bg-black p-[9px] shadow-[0_30px_80px_rgba(0,0,0,0.55)] ${className}`}>
            <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-[#0b1418]">
                {children}
                <div className="pointer-events-none absolute left-1/2 top-2 h-[22px] w-[34%] -translate-x-1/2 rounded-full bg-black" />
            </div>
        </div>
    );
}

// ── Chapters ───────────────────────────────────────────────────────────────

type Box = { x: number; y: number; w: number; h: number };
const hit = (a: Box, b: Box, m: number) => a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.h + m && a.y + a.h + m > b.y;

/**
 * Labels that fade in and out, one after another, at random free spots around the intro text.
 * They never move: each one fades in and fades out in the same place. Spots are picked against the
 * real on-screen extent of every line of text, so a label never lands on a word. Rendered into
 * <body> so the chapter's slide-in transition does not carry them sideways.
 */
function FloatingChips({ words, textRef }: { words: string[]; textRef: React.RefObject<HTMLDivElement | null> }) {
    const [mounted, setMounted] = useState(false);
    const [items, setItems] = useState<{ id: number; word: string; box: Box }[]>([]);
    const itemsRef = useRef(items);
    useEffect(() => { itemsRef.current = items; }, [items]);
    useEffect(() => { const id = window.setTimeout(() => setMounted(true), 0); return () => window.clearTimeout(id); }, []);

    useEffect(() => {
        let n = 0;
        const obstacles = (): Box[] => {
            const root = textRef.current; if (!root) return [];
            const range = document.createRange();
            return [...root.querySelectorAll('p, h2 span span, button, span.text-xs')].map((el) => {
                range.selectNodeContents(el);
                const r = range.getBoundingClientRect();
                return { x: r.left, y: r.top, w: r.width, h: r.height };
            }).filter((b) => b.w > 0);
        };
        const add = () => {
            const W = window.innerWidth, H = window.innerHeight;
            if (W < 1024) return;
            const word = words[n % words.length];
            const w = Math.round(word.length * 8.6 + 46), h = 38;
            const blocked = [
                ...obstacles().map((b) => ({ ...b, m: 36 })),
                ...itemsRef.current.map((c) => ({ ...c.box, m: 40 })),
                { x: 0, y: 0, w: W, h: 96, m: 0 },                       // top bar
                { x: 0, y: H / 2 - 50, w: 84, h: 100, m: 0 },            // side arrows
                { x: W - 84, y: H / 2 - 50, w: 84, h: 100, m: 0 },
            ];
            for (let tries = 0; tries < 60; tries++) {
                const box = { x: 24 + Math.random() * (W - w - 48), y: 100 + Math.random() * (H - h - 130), w, h };
                if (blocked.some((b) => hit(box, b, b.m))) continue;
                const id = n++;
                setItems((cur) => [...cur, { id, word, box }]);
                window.setTimeout(() => setItems((cur) => cur.filter((c) => c.id !== id)), 5200);
                return;
            }
        };
        const first = window.setTimeout(add, 1400);
        const timer = window.setInterval(add, 2000);
        return () => { window.clearTimeout(first); window.clearInterval(timer); };
    }, [words, textRef]);

    if (!mounted) return null;
    return createPortal(
        <div className="pointer-events-none fixed inset-0 z-[5]" data-chips aria-hidden>
            <AnimatePresence>
                {items.map((c) => (
                    <motion.span key={c.id} className="liquid-glass !absolute !rounded-full px-5 py-2 text-sm font-semibold text-white/90 ![transition:none]"
                        style={{ left: c.box.x, top: c.box.y }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.8, ease: 'easeInOut' }}>
                        <span className="relative z-10 whitespace-nowrap">{c.word}</span>
                    </motion.span>
                ))}
            </AnimatePresence>
        </div>,
        document.body,
    );
}

function Intro({ t, lang, go }: ChapterProps) {
    const textRef = useRef<HTMLDivElement>(null);
    return (
        <div ref={textRef} className="relative w-full py-10 text-center">
            <FloatingChips words={INTRO.chips[lang]} textRef={textRef} />
            <motion.p {...rise(0)} className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#8fd3ea]">{t(INTRO.kicker)}</motion.p>
            <Headline lines={INTRO.title[lang]} size="xl" />
            <motion.p {...rise(0.45)} className="mx-auto mt-7 max-w-xl text-base text-white/70 md:text-lg">{t(INTRO.sub)}</motion.p>
            <motion.div {...rise(0.6)} className="mt-10 flex flex-col items-center gap-3">
                <button onClick={() => go(1)} className="group inline-flex items-center gap-3 rounded-full bg-[#A7566A] px-8 py-4 font-semibold shadow-[0_10px_40px_rgba(167,86,106,0.45)] transition hover:bg-[#FF7A59]">
                    {t(UI.start)}
                    <svg viewBox="0 0 24 24" className="h-5 w-5 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.2}><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <span className="text-xs text-white/45">{t(UI.hint)}</span>
            </motion.div>
        </div>
    );
}

const ICONS: Record<string, React.ReactNode> = {
    web: <path d="M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01" />,
    google: <path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
    video: <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM10 9l5 3-5 3z" />,
    ai: <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z" />,
};

function Pillars({ t, lang }: ChapterProps) {
    return (
        <div className="w-full">
            <Headline lines={lang === 'es' ? ['Cuatro piezas,', 'un solo sistema'] : ['Four pieces,', 'one system']} />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PILLARS.map((p, k) => (
                    <motion.div key={p.icon} {...rise(0.25 + k * 0.08)} className="liquid-glass liquid-glass-hover p-6">
                        <div className="relative z-10">
                            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-[#8fd3ea]">
                                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">{ICONS[p.icon]}</svg>
                            </span>
                            <p className="mt-6 font-mono text-[11px] text-white/45">0{k + 1}</p>
                            <h3 className="mt-1 text-xl font-bold">{t(p.title)}</h3>
                            <p className="font-serif text-lg italic text-[#FF9C80]">{t(p.line)}</p>
                            <p className="mt-3 text-sm leading-relaxed text-white/65">{t(p.detail)}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

function Process({ t, lang }: ChapterProps) {
    return (
        <div className="w-full">
            <Headline lines={lang === 'es' ? ['Simple, claro', 'y contigo en cada paso'] : ['Simple, clear', 'and with you at every step']} />
            <div className="relative mt-14">
                <motion.div className="absolute left-[23px] top-0 h-full w-[2px] origin-top bg-gradient-to-b from-[#057BA3] via-[#A7566A] to-[#FF7A59] md:left-0 md:top-[23px] md:h-[2px] md:w-full md:origin-left md:bg-gradient-to-r"
                    initial={{ scaleX: 0, scaleY: 0 }} animate={{ scaleX: 1, scaleY: 1 }} transition={{ duration: 1.4, delay: 0.3, ease: EASE }} />
                <div className="grid gap-10 md:grid-cols-4 md:gap-6">
                    {STEPS.map((s, k) => (
                        <motion.div key={k} {...rise(0.5 + k * 0.18)} className="relative flex gap-5 md:block">
                            <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/30 bg-[#00384B] font-mono text-sm font-bold shadow-[0_0_0_6px_rgba(0,28,38,0.9)]">{k + 1}</span>
                            <div className="md:mt-6">
                                <h3 className="text-xl font-bold">{t(s.title)}</h3>
                                <p className="mt-2 max-w-xs text-sm text-white/65">{t(s.text)}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function Webs({ t, lang }: ChapterProps) {
    const [sel, setSel] = useState(0);
    const s = SITES[sel];
    return (
        <div className="grid w-full grid-cols-1 items-center [&>*]:min-w-0 gap-10 lg:grid-cols-[1fr_auto]">
            <div className="min-w-0">
                <Headline lines={WEBS_COPY.title[lang]} />
                <Sub>{t(WEBS_COPY.sub)}</Sub>
                <div className="-mx-5 mt-8 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0" data-hscroll>
                    {SITES.map((x, k) => (
                        <motion.button key={x.name} {...rise(0.45 + k * 0.08)} onClick={() => setSel(k)}
                            className={`liquid-glass flex shrink-0 items-center gap-3 !rounded-2xl p-2.5 pr-5 text-left transition ${sel === k ? 'ring-2 ring-[#FF7A59]' : 'opacity-70 hover:opacity-100'}`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={x.poster} alt="" className="relative z-10 h-12 w-9 rounded-lg object-cover object-top" />
                            <span className="relative z-10">
                                <span className="block font-semibold">{x.name}</span>
                                <span className="block text-sm text-white/60">{t(x.kind)}</span>
                            </span>
                        </motion.button>
                    ))}
                </div>
            </div>
            <motion.div {...rise(0.3)} className="relative mx-auto">
                <div className="pointer-events-none absolute -inset-10 rounded-full bg-[#057BA3]/30 blur-3xl" />
                <Phone className="h-[min(62vh,560px)] aspect-[480/934]">
                    <AnimatePresence mode="wait">
                        <motion.video key={s.video} src={s.video} poster={s.poster} autoPlay muted loop playsInline
                            className="absolute inset-0 h-full w-full object-cover object-top"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} />
                    </AnimatePresence>
                </Phone>
            </motion.div>
        </div>
    );
}

function Stars({ className = 'h-4 w-4' }: { className?: string }) {
    return (
        <span className="inline-flex text-[#fbbc04]">
            {[0, 1, 2, 3, 4].map((k) => <svg key={k} viewBox="0 0 20 20" className={className} fill="currentColor"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" /></svg>)}
        </span>
    );
}

function Google({ t, lang }: ChapterProps) {
    return (
        <div className="w-full">
            <div className="max-w-3xl">
                <Headline lines={GOOGLE_COPY.title[lang]} />
                <Sub>{t(GOOGLE_COPY.sub)}</Sub>
            </div>
            <div className="mt-10 flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible lg:grid-cols-6" data-hscroll>
                {GBP.map((g, k) => (
                    <motion.figure key={g.name} {...rise(0.3 + k * 0.07)}
                        whileHover={{ y: -8, rotate: k % 2 ? 1.5 : -1.5 }}
                        className="liquid-glass w-48 shrink-0 overflow-hidden !rounded-2xl p-2 md:w-auto">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={g.img} alt={g.name} className="relative z-10 aspect-[736/837] w-full rounded-xl object-cover object-top" draggable={false} />
                        <figcaption className="relative z-10 px-1 pb-1 pt-2.5">
                            <span className="block truncate text-sm font-semibold">{g.name}</span>
                            {g.rating ? (
                                <span className="mt-0.5 flex items-center gap-1.5 text-xs text-white/70">
                                    <b className="text-white">{g.rating}</b><Stars className="h-3 w-3" />({g.count} {t(GOOGLE_COPY.reviews)})
                                </span>
                            ) : <span className="mt-0.5 block text-xs text-white/40">Google Business Profile</span>}
                        </figcaption>
                    </motion.figure>
                ))}
            </div>
        </div>
    );
}

function Videos({ t, lang }: ChapterProps) {
    const [loud, setLoud] = useState<number | null>(null);
    return (
        <div className="w-full">
            <div className="max-w-3xl">
                <Headline lines={VIDEOS_COPY.title[lang]} />
                <Sub>{t(VIDEOS_COPY.sub)}</Sub>
            </div>
            <div className="-mx-5 mt-10 snap-x snap-mandatory overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:px-0" data-hscroll>
                <div className="mx-auto flex w-max gap-4">
                {REELS.map((r, k) => (
                    <motion.div key={r.src[lang] + k} {...rise(0.3 + k * 0.08)} className="snap-center">
                        <ReelPhone src={r.src[lang]} name={r.name} kind={t(r.kind)} loud={loud === k} hint={t(UI.tapSound)}
                            onTap={() => setLoud(loud === k ? null : k)} />
                    </motion.div>
                ))}
                </div>
            </div>
        </div>
    );
}

function ReelPhone({ src, name, kind, loud, hint, onTap }: { src: string; name: string; kind: string; loud: boolean; hint: string; onTap: () => void }) {
    const ref = useRef<HTMLVideoElement>(null);
    useEffect(() => {
        const v = ref.current; if (!v) return;
        v.muted = !loud;
        if (loud) { v.currentTime = 0; void v.play().catch(() => {}); }
    }, [loud]);
    return (
        <button onClick={onTap} className="group block text-left">
            <Phone className={`h-[min(44vh,360px)] aspect-[9/16] transition ${loud ? 'ring-2 ring-[#FF7A59] ring-offset-4 ring-offset-transparent' : ''}`}>
                <video ref={ref} src={`/portfolio/reels/${src}.mp4`} poster={`/portfolio/reels/${src}.jpg`} autoPlay muted loop playsInline preload="metadata"
                    className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/55 backdrop-blur">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                        <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
                        {loud ? <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" /> : <path d="M16 9l5 6M21 9l-5 6" />}
                    </svg>
                </span>
                {!loud && <span className="absolute inset-x-0 top-10 mx-auto w-max rounded-full bg-black/50 px-3 py-1 text-[11px] opacity-0 backdrop-blur transition group-hover:opacity-100">{hint}</span>}
            </Phone>
            <p className="mt-3 text-sm font-semibold">{name}</p>
            <p className="text-xs text-white/55">{kind}</p>
        </button>
    );
}

function Voice({ t, lang }: ChapterProps) {
    const ref = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);
    const [prog, setProg] = useState(0);
    const words = t(VOICE_COPY.transcript).split(' ');
    const shown = playing || prog > 0 ? Math.ceil(prog * words.length) : 0;
    const toggle = () => {
        const a = ref.current; if (!a) return;
        if (playing) { a.pause(); a.currentTime = 0; setPlaying(false); setProg(0); return; }
        a.currentTime = 0; setProg(0);
        void a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };
    return (
        <div className="grid w-full grid-cols-1 items-center [&>*]:min-w-0 gap-6 lg:grid-cols-2 lg:gap-12">
            <audio key={lang} ref={ref} src={VOICE_COPY.audio[lang]} preload="auto"
                onTimeUpdate={(e) => { const a = e.currentTarget; if (a.duration) setProg(a.currentTime / a.duration); }}
                onEnded={() => { setPlaying(false); setProg(1); }} />
            <div>
                <Headline lines={VOICE_COPY.title[lang]} />
                <Sub>{t(VOICE_COPY.sub)}</Sub>
                <motion.div {...rise(0.5)} className="liquid-glass mt-8 max-w-xl p-5">
                    <p className="relative z-10 text-[15px] leading-relaxed">
                        {words.map((w, k) => (
                            <span key={k} className={`transition-colors duration-300 ${k < shown ? 'text-white' : 'text-white/30'}`}>{w} </span>
                        ))}
                    </p>
                </motion.div>
                <motion.p {...rise(0.6)} className="mt-4 flex max-w-xl items-start gap-2 text-xs text-white/50">
                    <span className="mt-[1px] rounded-full border border-white/20 px-2 py-0.5 font-semibold uppercase tracking-wider text-white/70">{lang === 'es' ? 'Muestra' : 'Sample'}</span>
                    {t(VOICE_COPY.note)}
                </motion.p>
            </div>
            <motion.div {...rise(0.3)} className="relative order-first mx-auto grid aspect-square w-[min(56vw,400px)] place-items-center lg:order-none">
                {[0, 1, 2, 3].map((k) => (
                    <motion.span key={k} className="absolute inset-0 rounded-full border border-[#8fd3ea]/40"
                        animate={playing ? { scale: [0.45, 1.05], opacity: [0.8, 0] } : { scale: 0.55 + k * 0.12, opacity: 0.12 }}
                        transition={playing ? { duration: 2.4, delay: k * 0.6, repeat: Infinity, ease: 'easeOut' } : { duration: 0.8 }} />
                ))}
                <motion.span className="absolute h-[58%] w-[58%] rounded-full bg-[conic-gradient(from_0deg,#057BA3,#A7566A,#FF7A59,#057BA3)] blur-2xl"
                    animate={{ rotate: 360, scale: playing ? 1.15 : 1 }} transition={{ rotate: { duration: playing ? 5 : 14, repeat: Infinity, ease: 'linear' }, scale: { duration: 0.6 } }} />
                <button onClick={toggle} aria-pressed={playing}
                    className="relative grid h-[58%] w-[58%] place-items-center rounded-full bg-[#00384B] sm:h-[46%] sm:w-[46%] text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_20px_60px_rgba(0,0,0,0.5)] ring-1 ring-white/25 transition hover:scale-105">
                    <span className="flex w-full min-w-0 flex-col items-center justify-center">
                        {playing ? (
                            <span className="flex h-9 items-center justify-center gap-[3px]">
                                {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                                    <motion.span key={k} className="w-[4px] rounded-full bg-[#FF9C80]"
                                        animate={{ height: [8, 30 - (k % 3) * 6, 12, 26, 8] }}
                                        transition={{ duration: 0.9 + (k % 3) * 0.2, repeat: Infinity, ease: 'easeInOut', delay: k * 0.08 }} />
                                ))}
                            </span>
                        ) : (
                            <svg viewBox="0 0 24 24" className="h-9 w-9 translate-x-[2px] text-[#FF9C80]" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
                        )}
                        <span className="mt-1.5 block w-full px-2 text-center text-[11.5px] font-semibold leading-tight sm:text-sm">{playing ? t(VOICE_COPY.playing) : t(VOICE_COPY.cta)}</span>
                    </span>
                </button>
            </motion.div>
        </div>
    );
}

function Flow({ t, lang }: ChapterProps) {
    const [step, setStep] = useState(0);
    const [auto, setAuto] = useState(true);
    const [ind, setInd] = useState(IDEAS[0].key);
    useEffect(() => {
        if (!auto) return;
        const id = window.setInterval(() => setStep((s) => (s + 1) % FLOW.length), 2800);
        return () => window.clearInterval(id);
    }, [auto]);
    const chat = FLOW.slice(0, step + 1).flatMap((f, k) => f.chat.map((m, j) => ({ ...m, key: `${k}-${j}` })));
    const ideas = IDEAS.find((x) => x.key === ind)!;
    return (
        <div className="grid w-full grid-cols-1 items-center [&>*]:min-w-0 gap-10 lg:grid-cols-[1fr_auto] lg:gap-14">
            <div className="min-w-0">
                <Headline lines={FLOW_COPY.title[lang]} size="md" />
                <motion.p {...rise(0.35)} className="mt-3 max-w-xl text-base text-white/70">{t(FLOW_COPY.sub)}</motion.p>
                <ol className="mt-6 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {FLOW.map((f, k) => (
                        <li key={k} className={k === FLOW.length - 1 ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''}>
                            <button onClick={() => { setAuto(false); setStep(k); }}
                                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${k === step ? 'bg-white/12 ring-1 ring-white/25' : 'hover:bg-white/5'}`}>
                                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-xs font-bold transition ${k <= step ? 'bg-[#FF7A59] text-[#00384B]' : 'bg-white/10 text-white/60'}`}>{k + 1}</span>
                                <span className={`text-[15px] font-semibold ${k === step ? 'text-white' : 'text-white/60'}`}>{t(f.title)}</span>
                            </button>
                        </li>
                    ))}
                </ol>
                <motion.div {...rise(0.5)} className="liquid-glass mt-6 p-4 md:p-5">
                    <div className="relative z-10">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8fd3ea]">{t(FLOW_COPY.ideasTitle)}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {IDEAS.map((x) => (
                                <button key={x.key} onClick={() => setInd(x.key)}
                                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition ${ind === x.key ? 'bg-white text-[#00384B]' : 'bg-white/10 text-white/75 hover:bg-white/20'}`}>
                                    {t(x.label)}
                                </button>
                            ))}
                        </div>
                        <AnimatePresence mode="wait">
                            <motion.ul key={ind} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}
                                className="mt-3 space-y-1.5">
                                {ideas.items.map((it, k) => (
                                    <li key={k} className="flex gap-2.5 text-sm text-white/85"><span className="text-[#FF9C80]">✦</span>{t(it)}</li>
                                ))}
                            </motion.ul>
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
            <motion.div {...rise(0.3)} className="mx-auto">
                <Phone className="h-[min(62vh,540px)] aspect-[9/18.5]">
                    <div className="flex h-full flex-col bg-[#0e1b21] pt-10">
                        <div className="flex items-center gap-3 border-b border-white/10 px-4 pb-3">
                            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#057BA3] to-[#A7566A] text-xs font-bold">AI</span>
                            <span><span className="block text-sm font-semibold">{lang === 'es' ? 'Tu negocio' : 'Your business'}</span><span className="block text-[10px] text-emerald-400">{lang === 'es' ? 'en línea' : 'online'}</span></span>
                        </div>
                        <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden p-3">
                            <AnimatePresence initial={false}>
                                {chat.slice(-6).map((m) => (
                                    <motion.div key={m.key} layout initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
                                        className={`max-w-[82%] rounded-2xl px-3 py-2 text-[13px] leading-snug ${m.from === 'client' ? 'self-end rounded-br-md bg-[#A7566A]' : 'self-start rounded-bl-md bg-white/12'}`}>
                                        {t(m.text)}
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </Phone>
            </motion.div>
        </div>
    );
}

function Reviews({ t, lang }: ChapterProps) {
    return (
        <div className="grid w-full grid-cols-1 items-center [&>*]:min-w-0 gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
                <Headline lines={REVIEWS.title[lang]} accent={ROSE} />
                <motion.div {...rise(0.4)} className="mt-8 flex items-center gap-5">
                    <span className="text-7xl font-bold tracking-tight md:text-8xl">{REVIEWS.profile.rating}</span>
                    <span>
                        <Stars className="h-6 w-6" />
                        <span className="mt-1 block text-sm text-white/65">{REVIEWS.profile.count} {lang === 'es' ? REVIEWS.googleLabel.es : REVIEWS.googleLabel.en} · XTek AI LLC</span>
                    </span>
                </motion.div>
                {/* Star-only reviews (no comment): compact pills under the rating. */}
                <motion.div {...rise(0.5)} className="mt-6 flex flex-wrap gap-2">
                    {REVIEWS.items.filter((r) => !r.text).map((r) => (
                        <span key={r.author} className="liquid-glass !rounded-full inline-flex items-center gap-2 px-3.5 py-2 text-sm">
                            <span className="relative z-10 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-[#057BA3] to-[#A7566A] text-[11px] font-bold uppercase">{r.author[0]}</span>
                            <span className="relative z-10 font-semibold">{r.author}</span>
                            <Stars className="relative z-10 h-3.5 w-3.5" />
                        </span>
                    ))}
                </motion.div>
                {lang === 'es' && <motion.p {...rise(0.55)} className="mt-4 text-xs text-white/40">Reseñas de Google, traducidas del inglés.</motion.p>}
            </div>
            <div className="columns-1 gap-4 sm:columns-2">
                {REVIEWS.items.filter((r) => r.text).map((r, k) => (
                    <motion.figure key={r.author} {...rise(0.3 + k * 0.1)} className="liquid-glass mb-4 break-inside-avoid p-5">
                        <div className="relative z-10">
                            <Stars />
                            {r.text && <blockquote className="mt-3 text-[15px] leading-relaxed text-white/85">“{t(r.text)}”</blockquote>}
                            <figcaption className={`${r.text ? 'mt-4' : 'mt-3'} flex items-center gap-3`}>
                                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#057BA3] to-[#A7566A] text-sm font-bold uppercase">{r.author[0]}</span>
                                <span><span className="block text-sm font-semibold">{r.author}</span>{r.note && <span className="block text-xs text-white/50">{r.note}</span>}</span>
                            </figcaption>
                        </div>
                    </motion.figure>
                ))}
            </div>
        </div>
    );
}

function Packages({ t, lang }: ChapterProps) {
    return (
        <div className="w-full">
            <div className="text-center">
                <Headline lines={PACKAGES_COPY.title[lang]} size="md" accent={ROSE} />
            </div>
            <div className="mt-5 grid items-stretch gap-4 lg:grid-cols-3">
                {PACKAGES.map((p, k) => (
                    <motion.div key={p.key} {...rise(0.3 + k * 0.1)}
                        className={`liquid-glass relative flex flex-col p-5 md:p-6 ${p.featured ? 'shadow-[0_0_0_1.5px_#FF7A59,0_30px_80px_rgba(255,122,89,0.25)]' : ''}`}>
                        {p.badge && <span className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FF7A59] px-4 py-1 text-xs font-bold text-[#00384B]">{t(p.badge)}</span>}
                        <div className="relative z-10 flex flex-1 flex-col">
                            <h3 className="text-xl font-bold">{t(p.name)}</h3>
                            <p className="mt-1 text-[13px] text-white/60 lg:min-h-[2.4rem]">{t(p.for)}</p>
                            <div className="mt-3 flex items-end gap-2">
                                <span className="text-4xl font-bold tracking-tight">{p.price}</span>
                                <span className="pb-1 text-[13px] text-white/60">{t(p.priceNote)}</span>
                            </div>
                            {p.monthly && <p className="mt-1 text-[13px] font-medium text-[#8fd3ea]">{t(p.monthly)}</p>}
                            {p.split ? <span className="mt-2 inline-flex w-fit rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/75">{t(PACKAGES_COPY.split)}</span> : !p.monthly && <span aria-hidden className="mt-2 hidden h-[26px] lg:block" />}
                            <ul className="mt-3 flex-1 space-y-1.5 border-t border-white/10 pt-3">
                                {p.items.map((it, j) => (
                                    <li key={j} className="flex gap-2.5 text-[13px] leading-snug text-white/85">
                                        <svg viewBox="0 0 20 20" className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-[#FF7A59]' : 'text-[#8fd3ea]'}`} fill="none" stroke="currentColor" strokeWidth={2.4}><path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        {t(it)}
                                    </li>
                                ))}
                            </ul>
                            {p.highlight && (
                                <p className="mt-3 rounded-2xl border border-[#FF7A59]/50 bg-[#FF7A59]/10 px-3.5 py-2.5 text-[12.5px] leading-snug text-white/90">
                                    <span className="mr-1 font-bold text-[#FF9C80]">★</span>{t(p.highlight)}
                                </p>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
            <motion.div {...rise(0.7)} className="mt-4">
                <p className="mb-2 text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#8fd3ea]">{t(PACKAGES_COPY.addonsTitle)}</p>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                    {ADDONS.map((a, k) => (
                        <div key={k} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 lg:gap-2 lg:px-3.5">
                            <span className="text-[12.5px] leading-snug text-white/85">{t(a.name)}</span>
                            <span className="shrink-0 text-right text-[13px] font-bold lg:max-w-[5.5rem]">{t(a.price)}</span>
                        </div>
                    ))}
                </div>
            </motion.div>
            <motion.p {...rise(0.8)} className="mt-3 text-center text-xs text-white/45">{t(PACKAGES_COPY.foot)}</motion.p>
        </div>
    );
}

function Close({ t, lang }: ChapterProps) {
    const btn = 'inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-semibold transition';
    return (
        <div className="w-full text-center">
            <Headline lines={CLOSE.title[lang]} size="xl" />
            <motion.p {...rise(0.4)} className="mx-auto mt-6 max-w-xl text-base text-white/70 md:text-lg">{t(CLOSE.sub)}</motion.p>
            <motion.div {...rise(0.55)} className="mt-10 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row">
                <a href={`tel:${CONTACT.tel}`} className={`${btn} bg-[#A7566A] shadow-[0_10px_40px_rgba(167,86,106,0.45)] hover:bg-[#FF7A59]`}>{t(CLOSE.call)} · {CONTACT.phone}</a>
                <a href={`https://wa.me/${CONTACT.tel.replace('+', '')}`} target="_blank" rel="noopener" className={`${btn} bg-[#25D366] text-[#073B2A] shadow-[0_10px_40px_rgba(37,211,102,0.35)] hover:bg-[#1ebe5b]`}>
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" /></svg>
                    {t(CLOSE.whatsapp)}
                </a>
                <a href={`sms:${CONTACT.tel}`} className={`${btn} liquid-glass !rounded-full hover:bg-white/10`}><span className="relative z-10">{t(CLOSE.text)}</span></a>
                <a href={`mailto:${CONTACT.email}`} className={`${btn} liquid-glass !rounded-full hover:bg-white/10`}><span className="relative z-10">{t(CLOSE.email)}</span></a>
            </motion.div>
            <motion.div {...rise(0.75)} className="mt-14 flex items-center justify-center gap-3 text-sm text-white/55">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/xtek-simbolo-negativo.svg" alt="" className="h-7 w-7" />
                {t(CLOSE.sign)}
            </motion.div>
            {/* Legal notice: opens the main site's pages in a new tab so the deck stays open. */}
            <motion.p {...rise(0.85)} className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-white/40">
                <a href={`${SITE_ORIGIN}${LEGAL_PATHS[lang].privacy}`} target="_blank" rel="noopener" className="underline-offset-2 hover:text-white/70 hover:underline">{lang === 'es' ? 'Privacidad' : 'Privacy'}</a>
                <a href={`${SITE_ORIGIN}${LEGAL_PATHS[lang].terms}`} target="_blank" rel="noopener" className="underline-offset-2 hover:text-white/70 hover:underline">{lang === 'es' ? 'Términos' : 'Terms'}</a>
                <button type="button" onClick={openCookieSettings} className="underline-offset-2 hover:text-white/70 hover:underline">{lang === 'es' ? 'Tus opciones de privacidad' : 'Your privacy choices'}</button>
            </motion.p>
        </div>
    );
}

// ── Productos: My Loyalink + KIOSIVA ───────────────────────────────────────

/** Draws a fixed-size design (w px wide) scaled to the width of its box, so small mockups keep real proportions. */
function Scale({ w, h, children, className = '' }: { w: number; h?: number; children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [box, setBox] = useState({ s: 0, ch: 0 });
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const ro = new ResizeObserver(() => setBox({ s: el.clientWidth / w, ch: el.clientHeight }));
        ro.observe(el);
        return () => ro.disconnect();
    }, [w]);
    const { s, ch } = box;
    return (
        <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={h ? { height: h * s } : undefined}>
            <div className="absolute left-0 top-0 origin-top-left" style={{ width: w, height: h ?? (s ? ch / s : 0), transform: `scale(${s})`, opacity: s ? 1 : 0 }}>
                {children}
            </div>
        </div>
    );
}

function Products({ t, lang }: ChapterProps) {
    const [tab, setTab] = useState<'loyal' | 'kiosk'>('loyal');
    const loyal = useLoyal();
    const swap = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -12 }, transition: { duration: 0.35, ease: EASE } };
    return (
        // Phones: title + tabs, then the demo, then the copy. Desktop: copy on the left, demo on the right.
        <div className="grid w-full grid-cols-1 gap-8 [&>*]:min-w-0 lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-6">
            <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
                <Headline lines={PRODUCTS_COPY.title[lang]} size="md" />
                <motion.p {...rise(0.3)} className="mt-3 max-w-xl text-[15px] text-white/65 lg:[@media(max-height:800px)]:hidden">{t(PRODUCTS_COPY.sub)}</motion.p>
                <motion.div {...rise(0.4)} className="liquid-glass mt-5 flex w-fit !rounded-full p-1" role="tablist">
                    {([['loyal', 'My Loyalink'], ['kiosk', 'KIOSIVA']] as const).map(([k, label]) => (
                        <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
                            className={`relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${tab === k ? 'text-[#00384B]' : 'text-white/70 hover:text-white'}`}>
                            {tab === k && <motion.span layoutId="product-pill" className="absolute inset-0 -z-10 rounded-full bg-white" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                            {label}
                        </button>
                    ))}
                </motion.div>
            </div>
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
                <AnimatePresence mode="wait">
                    <motion.div key={tab} {...swap} className="mx-auto w-full lg:w-auto">
                        {tab === 'loyal' ? <LoyalPhone t={t} lang={lang} st={loyal} /> : <KioskDevice t={t} lang={lang} />}
                    </motion.div>
                </AnimatePresence>
            </div>
            <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
                <AnimatePresence mode="wait">
                    <motion.div key={tab} {...swap}>
                        {tab === 'loyal' ? <LoyalCopy t={t} st={loyal} /> : <KioskCopy t={t} />}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}

function Points({ items, t }: { items: Record<Lang, string>[]; t: TFn }) {
    return (
        <ul className="mt-4 space-y-2">
            {items.map((it, k) => (
                <li key={k} className="flex gap-2.5 text-[15px] text-white/85"><span className="text-[#FF9C80]">✦</span>{t(it)}</li>
            ))}
        </ul>
    );
}

function Seg<K extends string>({ value, options, onChange }: { value: K; options: [K, string][]; onChange: (k: K) => void }) {
    return (
        <div className="flex rounded-full bg-white/10 p-0.5">
            {options.map(([k, label]) => (
                <button key={k} onClick={() => onChange(k)} aria-pressed={value === k}
                    className={`rounded-full px-3 py-1 text-[12.5px] font-semibold transition ${value === k ? 'bg-white text-[#00384B]' : 'text-white/70 hover:text-white'}`}>{label}</button>
            ))}
        </div>
    );
}

// Stamp spots on the strip image, where My Loyalink draws them (4 columns: 2 · 3 · 3 · 2).
const STAMP_X = [19.2, 39.8, 60.5, 81.1];
const STAMP_Y = [22, 49.7, 77.3];
const STAMPS: [number, number][] = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2], [2, 2]];
type LoyalCard = (typeof LOYAL_CARDS)[number];

function StampStrip({ card, count, reward }: { card: LoyalCard; count: number; reward: string }) {
    return (
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: card.aspect ?? '315 / 100' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.strip} alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
            {STAMPS.map(([c, r], k) => (
                <span key={k} className="absolute aspect-square w-[8.6%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${(card.sx ?? STAMP_X)[c]}%`, top: `${(card.sy ?? STAMP_Y)[r]}%` }}>
                    <span className="absolute inset-0 rounded-full bg-white/80 shadow-[0_1px_3px_rgba(0,0,0,0.3)] backdrop-blur-[2px]" />
                    <span className="absolute inset-[16%] rounded-full border border-dashed border-neutral-400/70" />
                    <AnimatePresence>
                        {k < count && (
                            <motion.span key="on" initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, opacity: 0 }}
                                transition={{ type: 'spring', stiffness: 520, damping: 18 }}
                                className="absolute inset-[7%] grid place-items-center overflow-hidden rounded-full" style={{ background: card.stampLogo ? '#fff' : card.bg }}>
                                {card.stampLogo
                                    // eslint-disable-next-line @next/next/no-img-element
                                    ? <img src={card.logo} alt="" className="h-[78%] w-[78%] rounded-full object-cover" draggable={false} />
                                    : <svg viewBox="0 0 24 24" className="h-[62%] w-[62%]" fill="none" stroke={card.fg} strokeWidth={3.2}><path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </span>
            ))}
            <AnimatePresence>
                {count >= 10 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.35 }}
                        className="absolute inset-0 grid place-items-center bg-black/40">
                        <motion.span initial={{ scale: 0.6 }} animate={{ scale: [0.6, 1.12, 1] }} transition={{ delay: 0.4, duration: 0.6 }}
                            className="rounded-full px-4 py-1.5 text-[13px] font-bold shadow-lg" style={{ background: card.bg, color: card.fg }}>
                            ★ {reward}
                        </motion.span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function QrBox({ code }: { code?: boolean }) {
    return (
        <div className={`grid place-items-center bg-white ${code ? 'rounded-[16px] px-4 py-4' : 'rounded-[6px] p-2'}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/portfolio/products/qr.svg" alt="" className="h-[96px] w-[96px]" draggable={false} />
            {code && <span className="mt-2 font-mono text-[10px] tracking-wider text-neutral-400">a1b2c3d4...</span>}
        </div>
    );
}

/** Apple Wallet pass, laid out like the real Rollito's pass on an iPhone. */
function AppleCard({ card, count, t }: { card: LoyalCard; count: number; t: TFn }) {
    const L = LOYALINK.labels;
    const fields: [string, string][] = [[t(L.member), t(LOYALINK.member)], [t(L.stamps), `${count} / 10`], [t(L.news), card.program]];
    return (
        <div className="w-[280px] overflow-hidden rounded-[12px] shadow-[0_18px_40px_rgba(0,0,0,0.5)]" style={{ background: card.bg, color: card.fg }}>
            <div className="flex items-center gap-3 px-3.5 py-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={card.logo} alt="" className={`h-9 w-9 object-cover ${card.squareLogo ? 'rounded-[3px]' : 'rounded-full'}`} draggable={false} />
                <span className="text-[15px] font-bold">{card.program}</span>
            </div>
            <StampStrip card={card} count={count} reward={t(LOYALINK.reward)} />
            <div className="flex gap-4 px-3.5 pt-2.5">
                {fields.map(([l, v]) => (
                    <div key={l} className="min-w-0 shrink-0 last:shrink">
                        <div className="text-[9px] font-bold tracking-[0.06em]">{l}</div>
                        <div className="truncate text-[12.5px]">{v}</div>
                    </div>
                ))}
            </div>
            <div className="flex justify-center pb-5 pt-10"><QrBox /></div>
        </div>
    );
}

/** Google Wallet pass, laid out like the real cards on Android. */
function GoogleCard({ card, count, t }: { card: LoyalCard; count: number; t: TFn }) {
    const L = LOYALINK.labels;
    return (
        <div className="w-[280px] overflow-hidden rounded-[20px] shadow-[0_18px_40px_rgba(0,0,0,0.5)]" style={{ background: card.bg, color: card.fg }}>
            <div className="flex items-center gap-2.5 px-4 pt-3.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={card.logo} alt="" className="h-8 w-8 rounded-full object-cover" draggable={false} />
                <span className="text-[13px] font-semibold">{t(L.issuer)}</span>
            </div>
            <div className="px-4 pt-3 text-[22px] font-bold leading-tight">{card.program}</div>
            <div className="flex justify-between px-4 pt-2.5">
                <div><div className="text-[11px] opacity-80">{t(L.total)}</div><div className="text-[18px] font-bold">10</div></div>
                <div className="text-right"><div className="text-[11px] opacity-80">{t(L.done)}</div><div className="text-[18px] font-bold">{count}</div></div>
            </div>
            <div className="px-4 pb-4 pt-3"><QrBox code /></div>
            <StampStrip card={card} count={count} reward={t(LOYALINK.reward)} />
        </div>
    );
}

function useLoyal() {
    const [os, setOs] = useState<'ios' | 'android'>('ios');
    const [which, setWhich] = useState<string>(LOYAL_CARDS[0].key);
    const [count, setCount] = useState(3);
    const [note, setNote] = useState<null | 'full' | 'near'>(null);
    useEffect(() => {
        if (!note) return;
        const id = window.setTimeout(() => setNote(null), 4200);
        return () => window.clearTimeout(id);
    }, [note]);
    const add = () => {
        if (count >= 10) { setCount(0); setNote(null); return; }
        const n = count + 1;
        setCount(n);
        if (n === 10) window.setTimeout(() => setNote('full'), 700);
    };
    const card = LOYAL_CARDS.find((c) => c.key === which)!;
    return { os, setOs, which, setWhich, count, note, setNote, add, card };
}
type LoyalState = ReturnType<typeof useLoyal>;

function LoyalCopy({ t, st }: { t: TFn; st: LoyalState }) {
    return (
        <div>
            <h3 className="text-xl font-bold tracking-tight md:text-2xl">{t(LOYALINK.tagline)}</h3>
            <p className="mt-2 max-w-xl text-[15px] text-white/70">{t(LOYALINK.desc)}</p>
            <Points items={LOYALINK.points} t={t} />
            <div className="hidden lg:block"><LoyalControls t={t} st={st} /></div>
            <p className="mt-4 inline-flex rounded-full bg-[#FF7A59]/15 px-4 py-1.5 text-sm font-semibold text-[#FF9C80] ring-1 ring-[#FF7A59]/30">{t(LOYALINK.price)}</p>
        </div>
    );
}

function LoyalControls({ t, st }: { t: TFn; st: LoyalState }) {
    const { os, setOs, which, setWhich, count, setNote, add } = st;
    return (
        <div className="liquid-glass mt-5 max-w-xl p-4 text-left">
            <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 rounded-full border border-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/70">{t(PRODUCTS_COPY.demo)}</span>
                    <Seg value={os} onChange={setOs} options={[['ios', 'iPhone'], ['android', 'Android']]} />
                    <Seg value={which} onChange={(k) => { setWhich(k); setNote(null); }} options={LOYAL_CARDS.map((c) => [c.key, c.short] as [string, string])} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                    <button onClick={add} className="rounded-full bg-[#A7566A] px-5 py-2.5 text-sm font-semibold shadow-[0_8px_30px_rgba(167,86,106,0.45)] transition hover:bg-[#FF7A59]">
                        {count >= 10 ? t(LOYALINK.reset) : `+ ${t(LOYALINK.add)}`}
                    </button>
                    <button onClick={() => setNote('near')} className="rounded-full bg-white/10 px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:bg-white/20">
                        {t(LOYALINK.near)}
                    </button>
                </div>
                <p className="mt-2.5 text-xs text-white/50 lg:[@media(max-height:760px)]:hidden">{t(LOYALINK.hint)} · {t(LOYALINK.real)}</p>
            </div>
        </div>
    );
}

function LoyalPhone({ t, lang, st }: { t: TFn; lang: Lang; st: LoyalState }) {
    const { os, which, count, note, card } = st;
    return (
        <div className="mx-auto flex w-full flex-col items-center lg:w-fit">
            <Phone className="h-[min(58vh,520px)] aspect-[9/18.5] lg:h-[min(64vh,560px)]">
                    <Scale w={300} className="h-full">
                        <div className="relative flex h-full flex-col items-center justify-center bg-black pb-6">
                            {/* Which wallet the card lives in: icon + name, like the top of each app */}
                            <div className="mb-4 flex w-full items-center gap-2.5 px-5">
                                {os === 'ios' ? (
                                    <svg viewBox="0 0 40 40" className="h-8 w-8 shrink-0" aria-hidden>
                                        <rect width="40" height="40" rx="9" fill="#111" />
                                        <rect x="7" y="9" width="26" height="9" rx="2.5" fill="#3D9BE9" />
                                        <rect x="7" y="13" width="26" height="9" rx="2.5" fill="#F5B83D" />
                                        <rect x="7" y="17" width="26" height="9" rx="2.5" fill="#F0604D" />
                                        <path d="M7 22h9.5c1 0 1.6.6 2.2 1.3.6.8 1.3 1.2 2.3 1.2s1.7-.4 2.3-1.2c.6-.7 1.2-1.3 2.2-1.3H33v8a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="#E8E8ED" />
                                    </svg>
                                ) : (
                                    <svg viewBox="0 0 40 40" className="h-8 w-8 shrink-0" aria-hidden>
                                        <rect width="40" height="40" rx="20" fill="#fff" />
                                        <rect x="9" y="10" width="22" height="7" rx="3" fill="#EA4335" />
                                        <rect x="9" y="14.5" width="22" height="7" rx="3" fill="#FBBC04" />
                                        <rect x="9" y="19" width="22" height="7" rx="3" fill="#34A853" />
                                        <path d="M9 26.5c0-1.4 1.1-2.5 2.5-2.5H31v4a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4z" fill="#4285F4" />
                                    </svg>
                                )}
                                <span className="text-[16px] font-semibold text-white">{os === 'ios' ? 'Apple Wallet' : 'Google Wallet'}</span>
                                <span className="ml-auto rounded-full bg-white/15 px-2.5 py-0.5 text-sm tracking-widest text-white/80">{os === 'ios' ? '•••' : '⋮'}</span>
                            </div>
                            <AnimatePresence mode="wait">
                                <motion.div key={os + which} initial={{ opacity: 0, y: 30, rotateX: 18 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.45, ease: EASE }} style={{ transformPerspective: 900 }}>
                                    {os === 'ios' ? <AppleCard card={card} count={count} t={t} /> : <GoogleCard card={card} count={count} t={t} />}
                                </motion.div>
                            </AnimatePresence>
                            <div className="mt-4 flex gap-2" aria-hidden>
                                {LOYAL_CARDS.map((c) => <span key={c.key} className={`h-1.5 w-1.5 rounded-full ${c.key === which ? 'bg-white' : 'bg-white/35'}`} />)}
                            </div>
                            <AnimatePresence>
                                {note && (
                                    <motion.div key={note} initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -90, opacity: 0 }}
                                        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                                        className="absolute inset-x-2.5 top-9 z-10 flex gap-2.5 rounded-[18px] bg-white/90 p-3 text-black shadow-xl backdrop-blur">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={card.logo} alt="" className="h-9 w-9 shrink-0 rounded-[9px] object-cover" />
                                        <span className="min-w-0 flex-1 text-[12.5px] leading-snug">
                                            <span className="flex justify-between gap-2 font-semibold"><span>{card.program}</span><span className="font-normal text-black/45">{t(LOYALINK.now)}</span></span>
                                            {t(note === 'full' ? LOYALINK.notifyFull : LOYALINK.notifyNear)}
                                        </span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </Scale>
                </Phone>
            <div className="w-full lg:hidden"><LoyalControls t={t} st={st} /></div>
            <span className="sr-only" aria-live="polite">{`${count} / 10 ${lang === 'es' ? 'sellos' : 'stamps'}`}</span>
        </div>
    );
}

// ── KIOSIVA ────────────────────────────────────────────────────────────────

const KIOSK_ORANGE = '#D9661A';
const money = (n: number) => `$${n.toFixed(2)}`;
const CUTLERY = 'M7 3v8a2 2 0 0 0 4 0V3M9 13v8M17 3c-2 2-2 6 0 8v10';

function FoodIcon({ k }: { k: string }) {
    const c = 'h-[68px] w-[68px] drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]';
    if (k === 'burger') return (<svg viewBox="0 0 48 48" className={c}><path d="M8 22c0-8 7-13 16-13s16 5 16 13z" fill="#F4B860" /><rect x="7" y="24" width="34" height="5" rx="2.5" fill="#5B8C3A" /><rect x="8" y="29" width="32" height="5" rx="2" fill="#7A3B22" /><path d="M8 35h32v2a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z" fill="#F4B860" /></svg>);
    if (k === 'tacos') return (<svg viewBox="0 0 48 48" className={c}><path d="M6 36a18 18 0 0 1 36 0z" fill="#F2C14E" /><path d="M11 33c3-7 8-10 13-10s10 3 13 10" stroke="#3E8E41" strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx="19" cy="27" r="2.4" fill="#D94F4F" /><circle cx="28" cy="26" r="2.4" fill="#D94F4F" /></svg>);
    if (k === 'salad') return (<svg viewBox="0 0 48 48" className={c}><circle cx="17" cy="22" r="7" fill="#5DBB63" /><circle cx="27" cy="19" r="7" fill="#3E9B4F" /><circle cx="33" cy="25" r="5" fill="#E2504C" /><path d="M6 26h36a18 14 0 0 1-36 0z" fill="#F5F0E6" /></svg>);
    return (<svg viewBox="0 0 48 48" className={c}><path d="M13 10h22l-3 32H16z" fill="#FFF3B0" stroke="#fff" strokeWidth={1.5} /><path d="M14.5 20h19l-2 21H16.5z" fill="#F6D646" /><circle cx="33" cy="12" r="6" fill="#9BD45A" /><path d="M30 4l-4 14" stroke="#E2504C" strokeWidth={2} /></svg>);
}

function KioskCopy({ t }: { t: TFn }) {
    return (
            <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/portfolio/products/kiosiva-horizontal-negativo.svg" alt="KIOSIVA" className="mb-4 h-7 w-auto" draggable={false} />
                <h3 className="text-xl font-bold tracking-tight md:text-2xl">{t(KIOSIVA.tagline)}</h3>
                <p className="mt-2 max-w-xl text-[15px] text-white/70">{t(KIOSIVA.desc)}</p>
                <Points items={KIOSIVA.points} t={t} />
            </div>
    );
}

function KioskDevice({ t, lang }: { t: TFn; lang: Lang }) {
    const [screen, setScreen] = useState<'welcome' | 'menu' | 'sent'>('welcome');
    const [cart, setCart] = useState<Record<string, number>>({});
    const [prices, setPrices] = useState<Record<string, number>>(() => Object.fromEntries(KIOSIVA.menu.map((m) => [m.key, m.price])));
    const [flash, setFlash] = useState(0);
    const [orders, setOrders] = useState<{ id: number; n: number; total: number }[]>([]);
    const n = Object.values(cart).reduce((a, b) => a + b, 0);
    const total = Object.entries(cart).reduce((a, [k, q]) => a + q * prices[k], 0);
    useEffect(() => {
        if (screen !== 'sent') return;
        const id = window.setTimeout(() => setScreen('welcome'), 3200);
        return () => window.clearTimeout(id);
    }, [screen]);
    const send = () => {
        setOrders((o) => [{ id: 24 + o.length, n, total }, ...o]);
        setCart({});
        setScreen('sent');
    };
    const bump = (d: number) => {
        setPrices((p) => ({ ...p, lemonade: Math.max(1, Math.round((p.lemonade + d) * 100) / 100) }));
        setFlash((f) => f + 1);
        setScreen((s) => (s === 'welcome' ? 'menu' : s));
    };
    const lemon = KIOSIVA.menu.find((m) => m.key === 'lemonade')!;
    return (
        <div className="w-full lg:w-[min(46vw,620px)]">
            <div className="relative mx-auto w-full max-w-[620px]">
                {/* Tablet in the business */}
                <div className="rounded-[26px] border border-white/20 bg-black p-[10px] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
                    <Scale w={640} h={430} className="rounded-[17px]">
                        <div className="relative h-[430px] w-[640px] overflow-hidden bg-[#0f0f10] text-white">
                            <AnimatePresence mode="wait">
                                {screen === 'welcome' && (
                                    <motion.button key="w" onClick={() => setScreen('menu')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.35 }}
                                        className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_30%_20%,#5a2a10,transparent_60%),radial-gradient(ellipse_at_80%_90%,#3b1a0a,transparent_55%)] text-center">
                                        <span className="grid h-20 w-20 place-items-center rounded-full bg-white">
                                            <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke={KIOSK_ORANGE} strokeWidth={2}><path d={CUTLERY} strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </span>
                                        <span className="mt-5 text-[40px] font-semibold tracking-tight">{t(KIOSIVA.business)}</span>
                                        <span className="mt-1 text-[16px] text-white/70">{t(KIOSIVA.welcomeSub)}</span>
                                        <motion.span animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 1.8, repeat: Infinity }}
                                            className="mt-7 rounded-full px-9 py-3.5 text-[18px] font-bold" style={{ background: KIOSK_ORANGE }}>{t(KIOSIVA.start)}</motion.span>
                                    </motion.button>
                                )}
                                {screen === 'menu' && (
                                    <motion.div key="m" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }} className="absolute inset-0 flex flex-col">
                                        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                                            <span className="flex items-center gap-2.5 text-[18px] font-medium">
                                                <span className="grid h-8 w-8 place-items-center rounded-full bg-white"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke={KIOSK_ORANGE} strokeWidth={2.4}><path d={CUTLERY} strokeLinecap="round" /></svg></span>
                                                {t(KIOSIVA.business)}
                                            </span>
                                            <span className="flex items-center gap-2">
                                                <span className="flex overflow-hidden rounded-lg border border-white/15 text-[12px] font-bold"><span className="bg-white px-2.5 py-1 text-black">{lang.toUpperCase()}</span><span className="px-2.5 py-1 text-white/50">{lang === 'es' ? 'EN' : 'ES'}</span></span>
                                                <motion.span key={n} animate={{ scale: n ? [1, 1.15, 1] : 1 }} className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[13px] font-bold">
                                                    ♡ {t(KIOSIVA.selection)}{n > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px]" style={{ background: KIOSK_ORANGE }}>{n}</span>}
                                                </motion.span>
                                            </span>
                                        </div>
                                        <div className="grid flex-1 grid-cols-4 gap-3 p-4">
                                            {KIOSIVA.menu.map((m) => (
                                                <button key={m.key} onClick={() => setCart((c) => ({ ...c, [m.key]: (c[m.key] ?? 0) + 1 }))}
                                                    className="group flex flex-col overflow-hidden rounded-2xl bg-[#1b1b1d] text-left ring-1 ring-white/10 transition active:scale-95">
                                                    <span className="grid h-[120px] place-items-center" style={{ background: `radial-gradient(circle at 50% 40%, ${m.color}55, ${m.color}18)` }}>
                                                        <span className="transition group-hover:scale-110"><FoodIcon k={m.key} /></span>
                                                    </span>
                                                    <span className="flex flex-1 flex-col p-3">
                                                        <span className="text-[14px] font-semibold leading-tight">{t(m.name)}</span>
                                                        <span className="mt-auto flex items-center justify-between pt-2">
                                                            <motion.span key={m.key === 'lemonade' ? flash : 0} initial={m.key === 'lemonade' && flash ? { color: '#FFC83D', scale: 1.25 } : false}
                                                                animate={{ color: '#ffffff', scale: 1 }} transition={{ duration: 0.9 }} className="text-[15px] font-bold">{money(prices[m.key])}</motion.span>
                                                            <span className="grid h-7 w-7 place-items-center rounded-full text-[14px] font-bold" style={{ background: KIOSK_ORANGE }}>{cart[m.key] ? cart[m.key] : '+'}</span>
                                                        </span>
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                        <AnimatePresence>
                                            {n > 0 && (
                                                <motion.div initial={{ y: 70 }} animate={{ y: 0 }} exit={{ y: 70 }} className="flex items-center justify-between border-t border-white/10 bg-[#161617] px-5 py-3">
                                                    <span className="text-[15px] text-white/80">{n} {t(KIOSIVA.items)} · <b className="text-white">{money(total)}</b></span>
                                                    <button onClick={send} className="rounded-full px-6 py-2.5 text-[15px] font-bold" style={{ background: KIOSK_ORANGE }}>{t(KIOSIVA.send)} →</button>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                )}
                                {screen === 'sent' && (
                                    <motion.div key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                                            className="grid h-24 w-24 place-items-center rounded-full bg-[#14B886]">
                                            <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="#fff" strokeWidth={3}><motion.path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.5 }} /></svg>
                                        </motion.span>
                                        <span className="mt-5 text-[28px] font-semibold">{t(KIOSIVA.sent)}</span>
                                        <span className="mt-1 text-[16px] text-white/60">{t(KIOSIVA.sentSub)}</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </Scale>
                </div>
                {/* Owner dashboard, in KIOSIVA's own colors: a strip under the tablet so it never covers the screen */}
                <div className="relative z-10 mx-auto -mt-3 grid w-[94%] gap-3 rounded-2xl bg-[#F4F8F5] p-3.5 text-[#0E3B2E] shadow-[0_20px_50px_rgba(0,0,0,0.5)] sm:grid-cols-[1.15fr_1fr] sm:gap-4">
                    <div className="min-w-0">
                        <div className="flex items-center gap-2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/portfolio/products/kiosiva-horizontal.svg" alt="KIOSIVA" className="h-4 w-auto" draggable={false} />
                            <span className="text-[11px] font-semibold text-[#4C5E57]">· {t(KIOSIVA.panel)}</span>
                            <span className="ml-auto flex items-center gap-1.5 text-[12px] font-semibold">
                                {t(KIOSIVA.orders)}
                                <motion.span key={orders.length} animate={{ scale: orders.length ? [1, 1.4, 1] : 1 }} className="grid h-5 min-w-5 place-items-center rounded-full bg-[#14B886] px-1 text-[11px] font-bold text-white">{orders.length}</motion.span>
                            </span>
                        </div>
                        <div className="mt-2 min-h-[30px]">
                            {orders.length === 0 && <p className="text-[12px] leading-snug text-[#4C5E57]">{t(KIOSIVA.noOrders)}</p>}
                            <AnimatePresence initial={false} mode="popLayout">
                                {orders.slice(0, 1).map((o) => (
                                    <motion.div key={o.id} initial={{ opacity: 0, y: -14, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }}
                                        className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[12px] ring-1 ring-[#14B886]/40">
                                        <span className="font-semibold">{t(KIOSIVA.order)} #{String(o.id).padStart(3, '0')}</span>
                                        <span className="text-[#4C5E57]">{o.n} {t(KIOSIVA.items)} · {money(o.total)}</span>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                    <div className="min-w-0 border-t border-[#CFE6DC] pt-2.5 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#4C5E57]">{t(KIOSIVA.editPrice)}</p>
                        <div className="mt-1.5 flex items-center justify-between">
                            <span className="text-[13px] font-semibold">{t(lemon.name)}</span>
                            <span className="flex items-center gap-1.5">
                                <button onClick={() => bump(-0.25)} aria-label="−0.25" className="grid h-7 w-7 place-items-center rounded-full bg-white font-bold ring-1 ring-[#CFE6DC] hover:bg-[#FFC83D]">−</button>
                                <span className="w-12 text-center text-[13px] font-bold">{money(prices.lemonade)}</span>
                                <button onClick={() => bump(0.25)} aria-label="+0.25" className="grid h-7 w-7 place-items-center rounded-full bg-white font-bold ring-1 ring-[#CFE6DC] hover:bg-[#FFC83D]">+</button>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
