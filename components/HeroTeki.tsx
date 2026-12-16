"use client";

import { useEffect, useId, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function HeroTeki() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { amount: 0.15 });
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const active = visible && !reduced;
  const id = useId().replace(/:/g, '');
  const paint = (name: string) => `url(#${id}-${name})`;

  return (
    <motion.figure ref={ref} className="relative mx-auto w-full max-w-sm text-center py-6"
      initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}>
      <motion.div animate={active ? { y: [0, -10, 0] } : { y: 0 }}
        transition={{ duration: active ? 4.8 : 0, repeat: active ? Infinity : 0, ease: 'easeInOut' }}>
        <motion.svg viewBox="0 0 360 280" className="w-full overflow-visible" role="img"
          aria-label={lang === 'es' ? 'Teki te da la bienvenida' : 'Teki welcomes you'}
          initial={reduced ? false : { rotate: -8 }} animate={{ rotate: 0 }}
          transition={{ type: 'spring', stiffness: 65, damping: 8, delay: 0.6 }}>
          <defs>
            <linearGradient id={`${id}-shell`} x1="0" y1="0" x2="0.8" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#C6D8D9"/></linearGradient>
            <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#55C6BF"/><stop offset="1" stopColor="#147585"/></linearGradient>
            <linearGradient id={`${id}-face`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#192B3D"/><stop offset="1" stopColor="#091C2B"/></linearGradient>
            <filter id={`${id}-glow`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3"/></filter>
          </defs>
          <g stroke="#273747" strokeWidth="3.5" strokeLinejoin="round">
            <path d="M103 75 80 39M257 75l23-36" stroke="#C5DCDD" strokeWidth="7"/>
            <circle cx="78" cy="35" r="11" fill={paint('rim')}/><circle cx="282" cy="35" r="11" fill={paint('rim')}/>
            <path d="M58 156C58 81 109 52 180 52s122 29 122 104v32c0 52-45 77-122 77S58 240 58 188Z" fill={paint('shell')}/>
            <path d="M154 54c-14 17-21 36-21 59m82-57c-12 15-18 32-21 53M129 240l10 22m75-21 9 21" fill="none" stroke="#6F929B" strokeWidth="2"/>
            <path d="M66 123c56-29 172-29 228 0l5 75c-14 36-224 37-238 0Z" fill={paint('rim')}/>
            <path d="M80 132c48-23 152-23 200 0l4 60c-21 27-187 27-208 0Z" fill={paint('face')} stroke="#137D87"/>
            <ellipse cx="59" cy="177" rx="15" ry="33" fill={paint('shell')}/><ellipse cx="301" cy="177" rx="15" ry="33" fill={paint('shell')}/>
          </g>
          <motion.g fill="#61E2D0" animate={active ? { opacity: [0.15, 0.65, 0.15] } : { opacity: 0.3 }} transition={{ duration: active ? 3.2 : 0, repeat: active ? Infinity : 0 }} filter={paint('glow')}>
            <circle cx="78" cy="35" r="11"/><circle cx="282" cy="35" r="11"/>
          </motion.g>
          {[139, 221].map(cx => (
            <motion.ellipse key={cx} cx={cx} cy="164" rx="12" ry="23" fill="#61E2D0"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              animate={active ? { scaleY: [1, 1, 0.08, 1, 1, 0.08, 1, 1] } : { scaleY: 1 }}
              transition={{ duration: active ? 6.2 : 0, times: [0, 0.55, 0.57, 0.6, 0.65, 0.67, 0.7, 1], repeat: active ? Infinity : 0 }}/>
          ))}
          <path d="M167 194q13 14 26 0" fill="none" stroke="#61E2D0" strokeWidth="5" strokeLinecap="round"/>
          <circle cx="75" cy="31" r="3.5" fill="#fff"/><circle cx="279" cy="31" r="3.5" fill="#fff"/>
          <path d="M97 89c20-15 42-20 63-21" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7"/>
        </motion.svg>
      </motion.div>
      <motion.div aria-hidden className="mx-auto mt-3 h-3 w-36 rounded-[50%] bg-[#001E2C]/50 blur-[3px]"
        animate={active ? { scaleX: [1, 0.82, 1], opacity: [0.5, 0.3, 0.5] } : { scaleX: 1 }}
        transition={{ duration: active ? 4.8 : 0, repeat: active ? Infinity : 0, ease: 'easeInOut' }}/>
      <figcaption className="mt-7 font-serif italic text-3xl text-[#F4F1EE]">
        {lang === 'es' ? 'Bienvenido, soy Teki.' : 'Welcome, I’m Teki.'}
      </figcaption>
    </motion.figure>
  );
}
