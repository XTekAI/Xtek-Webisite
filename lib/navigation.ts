// Navigation helpers for buttons that jump to a section of the home page (or the landing page).
// Client-side only: they read `window`.

const HEADER_OFFSET = 80;

const isLandingByQuery = () =>
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('mode') === 'landing';

/** Adds `?mode=landing` when the landing variant was selected with that query string, so it is not lost. */
export const modeHref = (path: string) => (isLandingByQuery() ? `${path}?mode=landing` : path);

/** URL of the home / landing page, optionally pointing at one of its sections (e.g. "contact"). */
export const homeHref = (sectionId?: string) => `${modeHref('/')}${sectionId ? `#${sectionId}` : ''}`;

/**
 * Page position (scrollY) where a section starts. A section pinned by GSAP (the services cards) sits
 * inside a ".pin-spacer": while pinned its own box is fixed to the screen, so measuring it would land
 * on the last card. Its spacer marks where the pin really starts, and the pin starts at the very top.
 */
export function sectionTop(element: HTMLElement): number {
    const spacer = element.parentElement;
    if (spacer && spacer.classList.contains('pin-spacer')) {
        // Land where the first card is already visible (its timeline label "card0"), not on an empty screen.
        const ST = (window as unknown as { ScrollTrigger?: { getAll: () => any[] } }).ScrollTrigger; // eslint-disable-line @typescript-eslint/no-explicit-any
        const st = ST?.getAll().find((t) => t.trigger === element);
        const tl = st?.animation;
        if (st && tl && tl.labels && tl.labels.card0 !== undefined) {
            return st.start + Math.min(1, (tl.labels.card0 + 0.15) / tl.duration()) * (st.end - st.start);
        }
        return spacer.getBoundingClientRect().top + window.scrollY;
    }
    return element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
}

/** Scrolls so the section sits just below the fixed header. Returns false when the section is not on this page. */
export function scrollToSection(id: string, behavior: ScrollBehavior = 'smooth'): boolean {
    const element = document.getElementById(id);
    if (!element) return false;
    window.scrollTo({ top: sectionTop(element), behavior });
    return true;
}

/**
 * Scrolls to a section and keeps correcting for a few seconds, because the layout can still move after
 * the first scroll (pinned GSAP sections, images and fonts loading). Stops as soon as the visitor
 * scrolls, taps or presses a key. Returns a function that cancels it.
 */
export function scrollToSectionSettled(id: string, behavior: ScrollBehavior = 'smooth'): () => void {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const userEvents = ['wheel', 'touchstart', 'keydown', 'mousedown'];

    const stop = () => {
        cancelled = true;
        timers.forEach(clearTimeout);
        userEvents.forEach((event) => window.removeEventListener(event, stop));
    };

    const correct = () => {
        if (cancelled) return;
        const element = document.getElementById(id);
        if (!element) return;
        const target = sectionTop(element);
        if (Math.abs(target - window.scrollY) > 12) window.scrollTo({ top: target, behavior: 'smooth' });
    };

    userEvents.forEach((event) => window.addEventListener(event, stop, { passive: true }));
    scrollToSection(id, behavior);
    [900, 1800, 3000, 4500].forEach((ms) => timers.push(setTimeout(correct, ms)));
    timers.push(setTimeout(stop, 5000));
    return stop;
}
