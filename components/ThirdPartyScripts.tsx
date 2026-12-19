"use client";

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { CONSENT_CHANGED_EVENT, effectiveConsent, readConsent } from '../lib/consent';
import { GA_ID, isAutomatedBrowser, isDebugHost, pageLanguage, trackEvent } from '../lib/analytics';
const META_PIXEL_ID = '783543120904007';

/**
 * Loads Google Analytics and the Meta Pixel according to the visitor's privacy
 * choice (see lib/consent.ts): they load by default in 'opt-out' mode unless the
 * visitor opted out or sends a Global Privacy Control signal.
 *
 * On the live domains, automated browsers (navigator.webdriver) get neither tool, so headless bots
 * don't count as visits. Outside the live domains (localhost, previews) GA runs in debug_mode, so
 * those visits show in DebugView and the "Developer traffic" filter keeps them out of the reports.
 */
export default function ThirdPartyScripts() {
    const [allowed, setAllowed] = useState<{ analytics: boolean; marketing: boolean } | null>(null);

    useEffect(() => {
        // Keep SSR tracking-free, then initialize from browser storage and subscribe to consent changes.
        const blocked = isAutomatedBrowser() && !isDebugHost();
        const current = () => (blocked ? { analytics: false, marketing: false } : effectiveConsent(readConsent()));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAllowed(current());
        const onChange = () => setAllowed(current());
        window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
        return () => window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
    }, []);

    // Clicks on WhatsApp, phone and email links, anywhere on the site (one listener for every link).
    // Only the link type, where it sits and the page path are sent — never the number or address.
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const link = (e.target as Element | null)?.closest?.('a[href]');
            if (!link) return;
            const href = (link.getAttribute('href') ?? '').toLowerCase();
            const name = href.startsWith('tel:')
                ? 'click_phone'
                : href.startsWith('mailto:')
                  ? 'click_email'
                  : /^https?:\/\/(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)\//.test(href)
                    ? 'click_whatsapp'
                    : '';
            if (!name) return;
            trackEvent(name, { link_location: linkLocation(link), page_path: window.location.pathname, site_language: pageLanguage() });
        };
        document.addEventListener('click', onClick, true);
        return () => document.removeEventListener('click', onClick, true);
    }, []);

    return (
        <>
            {allowed?.analytics && (
                <>
                    <Script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
                    <Script id="google-analytics" strategy="afterInteractive">
                        {`
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                            gtag('config', '${GA_ID}'${isDebugHost() ? ', { debug_mode: true }' : ''});
                        `}
                    </Script>
                </>
            )}

            {allowed?.marketing && (
                <Script id="meta-pixel" strategy="afterInteractive">
                    {`
                        !function(f,b,e,v,n,t,s)
                        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                        n.queue=[];t=b.createElement(e);t.async=!0;
                        t.src=v;s=b.getElementsByTagName(e)[0];
                        s.parentNode.insertBefore(t,s)}(window, document,'script',
                        'https://connect.facebook.net/en_US/fbevents.js');
                        fbq('init', '${META_PIXEL_ID}');
                        fbq('track', 'PageView');
                    `}
                </Script>
            )}
        </>
    );
}

/** Where a link sits: an explicit data-track-location, else header / footer / the section's id. */
function linkLocation(link: Element): string {
    const tagged = link.closest('[data-track-location]')?.getAttribute('data-track-location');
    if (tagged) return tagged;
    if (link.closest('header, nav')) return 'header';
    if (link.closest('footer')) return 'footer';
    const section = link.closest('section[id]')?.id;
    return section || 'body';
}
