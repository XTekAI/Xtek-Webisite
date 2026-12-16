"use client";

import React, { useEffect, useRef, useState } from 'react';
import CtaButton from './CtaButton';
import { useLanguage } from '../context/LanguageContext';
import { serviceByHomeIndex } from '../content/services';
import { saveServicesReturn, takeServicesReturn } from '../lib/serviceReturn';
import styles from './ServicesX.module.css';

// Services: the section stays on screen and, as you scroll, the XTEK "X" grows from the centre and
// flips the screen to its negative (dark ↔ light) to reveal the next service. Everything is driven by
// the scroll position (scrub): slow scroll = slow X, scroll up = the X shrinks back.
// No GSAP pin: a CSS sticky stage + one rAF loop that writes styles directly (no React re-render per frame).

// The XTEK mark (same geometry as favicon.svg): two chevrons in a 256×256 box.
const X_PATHS = ['M28 40H84L144 128L84 216H28L88 128Z', 'M228 40H172L112 128L172 216H228L168 128Z'];
const X_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${X_PATHS.map((d) => `<path d='${d}' fill='black'/>`).join('')}</svg>`,
)}")`;

type Theme = { bg: string; fg: string; muted: string; line: string; chipBg: string; accent: string; btn: string };
const DARK: Theme = { bg: '#00384B', fg: '#FFFFFF', muted: 'rgba(255,255,255,0.65)', line: 'rgba(255,255,255,0.16)', chipBg: 'rgba(255,255,255,0.06)', accent: '#E3A3B3', btn: 'dark' };
const LIGHT: Theme = { bg: '#F4F1EE', fg: '#00384B', muted: 'rgba(0,56,75,0.68)', line: 'rgba(0,56,75,0.16)', chipBg: 'rgba(0,56,75,0.05)', accent: '#A7566A', btn: 'light' };
const MALVA: Theme = { bg: '#A7566A', fg: '#FFFFFF', muted: 'rgba(255,255,255,0.8)', line: 'rgba(255,255,255,0.25)', chipBg: 'rgba(255,255,255,0.1)', accent: '#FFFFFF', btn: 'malva' };

const ICONS: string[] = [
  'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z',
  'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
  'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
  'M13 10V3L4 14h7v7l9-11h-7z',
];

type Panel = { title: string; desc: string; items: string[]; href: string; cta: string; isCustom?: boolean; theme: Theme };

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Split "SmartFlow AI: Growth Audit" so the part after ":" (or the last word) gets the brand italic.
function splitTitle(title: string): [string, string] {
  const i = title.indexOf(':');
  if (i > 0) return [title.slice(0, i + 1), title.slice(i + 1).trim()];
  const parts = title.split(' ');
  if (parts.length < 2) return [title, ''];
  return [parts.slice(0, -1).join(' '), parts[parts.length - 1]];
}

const ServicesX: React.FC = () => {
  const { t, lang } = useLanguage();
  const wrapRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const outlineRef = useRef<SVGSVGElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  const s = t.services as any; // eslint-disable-line @typescript-eslint/no-explicit-any
  const panels: Panel[] = [1, 2, 3, 4, 5, 6].map((n, i) => ({
    title: s[`s${n}_title`],
    desc: s[`s${n}_desc`],
    items: s[`s${n}_items`],
    href: `/services/${serviceByHomeIndex(n)?.slug}`,
    cta: lang === 'es' ? 'Ver el servicio' : 'See the service',
    theme: i % 2 === 0 ? DARK : LIGHT,
  }));
  panels.push({ title: s.custom_title, desc: s.custom_desc, items: [], href: '#contact', cta: s.custom_cta, isCustom: true, theme: MALVA });
  const N = panels.length;

  // Scroll distance per service (in viewport heights).
  const stepVh = () => (window.innerWidth < 768 ? 0.85 : 1.1);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    const size = () => {
      wrap.style.height = `${(stageRef.current?.offsetHeight ?? window.innerHeight) + (N - 1) * stepVh() * window.innerHeight}px`;
    };
    size();

    let raf = 0;
    let lastActive = -1;
    const render = () => {
      raf = 0;
      const vh = window.innerHeight;
      const total = wrap.offsetHeight - (stageRef.current?.offsetHeight ?? vh);
      const p = total > 0 ? clamp01(-wrap.getBoundingClientRect().top / total) : 0;
      const seg = p * (N - 1);
      const i = Math.min(N - 2, Math.floor(seg));
      // Each segment: hold, then the X transition, then hold.
      const raw = clamp01((seg - i - 0.18) / 0.64);
      const k = seg >= N - 1 ? 1 : easeInOut(raw);
      const big = Math.max(window.innerWidth, vh) * 7.5; // X size where its solid centre covers the screen

      layerRefs.current.forEach((el, j) => {
        if (!el) return;
        el.inert = j !== Math.min(N - 1, Math.round(seg));
        el.setAttribute('aria-hidden', String(el.inert));
        if (j <= i) {
          el.style.visibility = j === i ? 'visible' : 'hidden';
          el.style.webkitMaskImage = el.style.maskImage = 'none';
        } else if (j === i + 1) {
          el.style.visibility = k > 0 ? 'visible' : 'hidden';
          if (k >= 0.999) {
            el.style.webkitMaskImage = el.style.maskImage = 'none';
          } else {
            const sz = Math.max(1, big * k * k * k);
            el.style.webkitMaskImage = el.style.maskImage = X_MASK;
            el.style.setProperty('-webkit-mask-size', `${sz}px ${sz}px`);
            el.style.maskSize = `${sz}px ${sz}px`;
          }
        } else {
          el.style.visibility = 'hidden';
        }
      });

      // Outgoing content: pushes back and blurs. Incoming: words rise in.
      contentRefs.current.forEach((c, j) => {
        if (!c) return;
        if (j === i) {
          c.style.transform = `scale(${1 - 0.08 * k}) translateY(${-30 * k}px)`;
          c.style.filter = `blur(${6 * k}px)`;
          c.style.opacity = String(1 - 0.7 * k);
        } else if (j === i + 1) {
          c.style.transform = `scale(${1.04 - 0.04 * k})`;
          c.style.filter = 'none';
          c.style.opacity = '1';
          c.style.setProperty('--reveal', String(k));
        } else {
          c.style.transform = 'none';
          c.style.filter = 'none';
          c.style.opacity = '1';
          c.style.setProperty('--reveal', j < i ? '1' : '0');
        }
        if (j === i) c.style.setProperty('--reveal', '1');
      });

      // A malva outline of the X rides the edge of the mask while it grows.
      const o = outlineRef.current;
      if (o) {
        const sz = Math.max(1, big * k * k * k);
        const show = k > 0.001 && k < 0.75;
        o.style.width = o.style.height = `${sz}px`;
        o.style.opacity = show ? String(1 - k / 0.75) : '0';
        o.style.stroke = panels[i + 1]?.theme === LIGHT ? '#A7566A' : '#E3A3B3';
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      const cur = Math.min(N - 1, Math.round(seg));
      if (navRef.current) {
        navRef.current.style.color = panels[cur].theme.fg;
        Array.from(navRef.current.children).forEach((b, j) => {
          (b as HTMLElement).style.opacity = j === cur ? '1' : '0.45';
          (b as HTMLElement).style.background = j === cur ? panels[cur].theme.chipBg : 'transparent';
          if (j === cur) b.setAttribute('aria-current', 'step');
          else b.removeAttribute('aria-current');
        });
        if (cur !== lastActive && window.innerWidth < 768) {
          const nav = navRef.current;
          const active = nav.children[cur] as HTMLElement;
          if (active) {
            const button = active.getBoundingClientRect();
            nav.scrollTo({ left: nav.scrollLeft + button.left - nav.getBoundingClientRect().left - (nav.clientWidth - button.width) / 2, behavior: 'smooth' });
          }
        }
      }
      lastActive = cur;
    };
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    let snapRaf = 0;
    let snapping = false;
    let touching = false;
    let lastY = window.scrollY;
    let direction = 1;
    const cancelSnap = () => {
      if (snapRaf) cancelAnimationFrame(snapRaf);
      snapRaf = 0;
      snapping = false;
      if (settleTimer) clearTimeout(settleTimer);
    };
    const settle = () => {
      if (touching || snapping) return;
      const top = wrap.getBoundingClientRect().top + window.scrollY;
      const distance = (wrap.offsetHeight - (stageRef.current?.offsetHeight ?? window.innerHeight)) / (N - 1);
      const position = (window.scrollY - top) / distance;
      // Only settle inside the sticky stage; entering and leaving the section stay native.
      if (position < 0 || position > N - 1) return;
      const nearest = Math.round(position);
      if (Math.abs(position - nearest) * distance < 4) return;
      const index = direction > 0 ? Math.ceil(position) : Math.floor(position);
      const from = window.scrollY;
      const target = top + index * distance;
      const started = performance.now();
      snapping = true;
      const tick = (now: number) => {
        const progress = clamp01((now - started) / 460);
        window.scrollTo({ top: from + (target - from) * easeInOut(progress), behavior: 'instant' });
        if (progress < 1) snapRaf = requestAnimationFrame(tick);
        else { snapping = false; snapRaf = 0; }
      };
      snapRaf = requestAnimationFrame(tick);
    };
    const scheduleSettle = () => {
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 180);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render);
      const delta = window.scrollY - lastY;
      if (!snapping && Math.abs(delta) > 1) direction = Math.sign(delta);
      lastY = window.scrollY;
      if (!snapping) scheduleSettle();
    };
    const onTouchStart = () => { touching = true; cancelSnap(); };
    const onTouchEnd = () => { touching = false; scheduleSettle(); };
    const onKey = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) cancelSnap();
    };
    const onResize = () => {
      size();
      onScroll();
    };
    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('wheel', cancelSnap, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);

    // Back from a service page: come back to that service.
    const back = takeServicesReturn();
    let tid: ReturnType<typeof setTimeout> | undefined;
    if (back !== null) {
      tid = setTimeout(() => {
        const top = wrap.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + back * stepVh() * window.innerHeight, behavior: 'instant' as ScrollBehavior });
      }, 60);
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', cancelSnap);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('keydown', onKey);
      cancelSnap();
      if (raf) cancelAnimationFrame(raf);
      if (tid) clearTimeout(tid);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, N, lang]);

  const goTo = (i: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + i * stepVh() * window.innerHeight, behavior: 'smooth' });
  };

  const renderPanel = (p: Panel, i: number, staticMode: boolean) => {
    const th = p.theme;
    const [a, b] = splitTitle(p.title);
    const words = a.split(' ');
    const reveal = (d: number): React.CSSProperties =>
      staticMode
        ? {}
        : {
            opacity: `clamp(0, calc((var(--reveal, 1) - ${0.35 + d}) * 6), 1)` as unknown as number,
            transform: `translateY(calc(clamp(0, calc((var(--reveal, 1) - ${0.35 + d}) * 6), 1) * -1em + 1em))`,
          };
    return (
      <div
        ref={(el) => { contentRefs.current[i] = el; }}
        className={`${styles.panel} h-full w-full max-w-6xl mx-auto px-6 md:px-12 pt-24 pb-28 md:pb-16 flex flex-col md:flex-row items-start md:items-center justify-center gap-8 md:gap-16 will-change-transform`}
        style={{ color: th.fg }}
      >
        <div className={`${styles.copy} flex-1 min-w-0`}>
          <div className={`${styles.badge} flex items-center gap-3 mb-5 md:mb-7`} style={reveal(0)}>
            <span className="w-11 h-11 md:w-12 md:h-12 rounded-2xl flex items-center justify-center" style={{ background: th.chipBg, color: th.accent }}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}><path strokeLinecap="round" strokeLinejoin="round" d={ICONS[i]} /></svg>
            </span>
            <span className="text-[11px] md:text-xs font-bold uppercase tracking-[0.3em]" style={{ color: th.muted }}>
              {p.isCustom ? (lang === 'es' ? 'A tu medida' : 'Built for you') : s.badge}
            </span>
          </div>
          <h3 className="text-[2rem] leading-[1.05] md:text-6xl font-bold tracking-tight" style={{ color: th.fg }}>
            {words.map((w, wi) => (
              <React.Fragment key={wi}><span className="inline-block" style={reveal(0.04 * (wi + 1))}>{w}</span>{' '}</React.Fragment>
            ))}
            {b && (
              <span className="inline-block font-serif italic font-normal" style={{ ...reveal(0.04 * (words.length + 1)), color: th.accent }}>{b}</span>
            )}
          </h3>
          <p className="mt-4 md:mt-6 text-base md:text-xl leading-relaxed max-w-xl" style={{ ...reveal(0.2), color: th.muted }}>{p.desc}</p>
          <div className={`${styles.cta} mt-6 md:mt-8`} style={reveal(0.26)}>
            <CtaButton href={p.href} onClick={p.isCustom ? undefined : () => saveServicesReturn(i)}
              className="touch-pan-y focus-visible:ring-2 focus-visible:ring-current active:scale-[0.98]">
              {p.cta}
            </CtaButton>
          </div>
        </div>
        {p.items.length > 0 && (
          <ul className={`${styles.features} ${staticMode ? styles.staticFeatures : ''} hidden md:block w-[38%] shrink-0 border-t`} style={{ borderColor: th.line }}>
            {p.items.map((it, ii) => (
              <li key={it} className="flex items-center gap-4 py-4 border-b text-lg" style={{ ...reveal(0.22 + ii * 0.04), borderColor: th.line }}>
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 256 256" aria-hidden>{X_PATHS.map((d, k) => <path key={k} d={d} fill={k ? th.fg : th.accent} />)}</svg>
                <span>{it}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  // Reduced motion: plain list, same content.
  if (reduced) {
    return (
      <section id="services" className="relative">
        {panels.map((p, i) => (
          <div key={i} className="min-h-[80svh] flex" style={{ background: p.theme.bg }}>{renderPanel(p, i, true)}</div>
        ))}
      </section>
    );
  }

  return (
    <section id="services" className="relative bg-primary">
      {/* Intro */}
      <div className="min-h-[60svh] flex flex-col items-center justify-center text-center px-6 pt-28 pb-16">
        <span className="text-xs md:text-sm font-bold text-secondary uppercase tracking-[0.35em] mb-6">{s.badge}</span>
        <h2 className="text-4xl md:text-7xl font-bold tracking-tight !text-white leading-[1.05] max-w-4xl">
          {s.title} <span className="font-serif italic font-normal text-secondary">{s.title_italic}</span>
        </h2>
        <p className="mt-6 text-base md:text-xl text-white/60 max-w-2xl">{s.description}</p>
      </div>

      <div ref={wrapRef} className="relative" style={{ height: `${(1 + (N - 1) * 1.1) * 100}svh` }}>
        <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
          {panels.map((p, i) => (
            <div
              key={i}
              ref={(el) => { layerRefs.current[i] = el; }}
              className="absolute inset-0"
              style={{
                background: p.theme.bg,
                zIndex: 10 + i,
                visibility: i === 0 ? 'visible' : 'hidden',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
              aria-hidden={false}
            >
              {renderPanel(p, i, false)}
            </div>
          ))}

          {/* Outline of the X that follows the growing mask */}
          <svg
            ref={outlineRef}
            viewBox="0 0 256 256"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[40]"
            style={{ width: 1, height: 1, opacity: 0, fill: 'none', strokeWidth: 0.6 }}
            aria-hidden
          >
            {X_PATHS.map((d, k) => <path key={k} d={d} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />)}
          </svg>

          {/* Progress + jump to each service */}
          <div className="absolute bottom-0 inset-x-0 z-[50]">
            <div ref={navRef} role="navigation" className={`${styles.nav} flex overflow-x-auto md:overflow-visible md:flex-wrap max-w-6xl mx-auto px-6 md:px-12 pb-28 md:pb-6 gap-2`} aria-label={lang === 'es' ? 'Elegir servicio' : 'Choose a service'}>
              {panels.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  className="shrink-0 text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full border border-current hover:!opacity-100 hover:!bg-secondary hover:!text-white hover:border-secondary hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 transition-all duration-300"
                >
                  {p.isCustom ? '+' : p.title.split(':')[0]}
                </button>
              ))}
            </div>
            <div className="h-[3px] bg-black/10">
              <div ref={barRef} className="h-full bg-secondary origin-left" style={{ transform: 'scaleX(0)' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesX;
