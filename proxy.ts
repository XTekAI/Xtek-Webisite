import { NextResponse, type NextRequest } from 'next/server';
import { MARKDOWN_LOOP_HEADER, MARKDOWN_PATH_HEADER, MARKDOWN_ROUTE, prefersMarkdown } from './lib/markdownNegotiation';

// The Meta Ads funnel lives only on landing.xtekai.com, and visitors there must not reach the main site.
//  - On the main site (xtekai.com / www): the landing and its legal copies are sent to the subdomain,
//    with the query string (UTMs, fbclid) kept.
//  - On the subdomain: only the landing pages and their legal copies exist. The main site's legal paths
//    go to the landing copies; any other path goes back to the landing.
// Keep these lists in step with AUDIT_PATHS / AUDIT_LEGAL in content/audit-landing.ts.

const MAIN_HOSTS = new Set(['xtekai.com', 'www.xtekai.com']);
const LANDING_HOSTS = new Set(['landing.xtekai.com', 'landing.localhost']);
const LANDING_ORIGIN = 'https://landing.xtekai.com';

// The sales presentation lives only on portfolio.xtekai.com, at its root, and has no way out: any other
// path on that host goes back to the root. On the main site, /portfolio is sent to the subdomain.
const PORTFOLIO_HOSTS = new Set(['portfolio.xtekai.com', 'portfolio.localhost']);
const PORTFOLIO_ORIGIN = 'https://portfolio.xtekai.com';
const PORTFOLIO_PATH = '/portfolio';

// The main site's legal pages, in both languages; the landing serves each one under /legal (same path).
const LEGAL = ['/privacy', '/terms', '/sms-terms', '/es/privacidad', '/es/terminos', '/es/terminos-sms'];
const LANDING_PAGES = new Set(['/', '/free-audit', '/auditoria-gratis', ...LEGAL.map((p) => `/legal${p}`)]);
const LEGAL_COPIES: Record<string, string> = Object.fromEntries(LEGAL.map((p) => [p, `/legal${p}`]));

export function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    // The Host header, not nextUrl.hostname (which next dev reports as "localhost" for landing.localhost).
    const host = request.headers.get('host') ?? request.nextUrl.host;
    const hostname = host.split(':')[0];
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

    if (MAIN_HOSTS.has(hostname)) {
        if (path === '/free-audit' || path === '/auditoria-gratis' || path.startsWith('/legal/')) {
            return NextResponse.redirect(`${LANDING_ORIGIN}${path}${search}`, 307);
        }
        if (path === PORTFOLIO_PATH) return NextResponse.redirect(`${PORTFOLIO_ORIGIN}/${search}`, 307);
        return markdownOrNext(request, pathname, search);
    }

    if (PORTFOLIO_HOSTS.has(hostname)) {
        if (path !== '/') {
            const proto = request.headers.get('x-forwarded-proto') ?? request.nextUrl.protocol.replace(':', '');
            return NextResponse.redirect(`${proto}://${host}/${search}`, 307);
        }
        const url = request.nextUrl.clone();
        url.pathname = PORTFOLIO_PATH;
        return NextResponse.rewrite(url);
    }

    if (LANDING_HOSTS.has(hostname)) {
        if (!LANDING_PAGES.has(path)) {
            const proto = request.headers.get('x-forwarded-proto') ?? request.nextUrl.protocol.replace(':', '');
            return NextResponse.redirect(`${proto}://${host}${LEGAL_COPIES[path] ?? '/'}${search}`, 307);
        }
        return NextResponse.next();
    }

    // Other hosts (localhost, Vercel preview URLs) behave like the main site.
    return markdownOrNext(request, pathname, search);
}

// Markdown for agents (main site only): a request that prefers text/markdown gets the same page as
// Markdown, at the same URL. Browsers never ask for it, so they always get the normal HTML.
function markdownOrNext(request: NextRequest, pathname: string, search: string) {
    if (request.headers.has(MARKDOWN_LOOP_HEADER) || !prefersMarkdown(request.headers.get('accept'))) {
        return NextResponse.next();
    }
    const url = request.nextUrl.clone();
    url.pathname = MARKDOWN_ROUTE;
    // The query keeps each page's rewrite URL distinct. The route handler does not see a query string
    // added by a rewrite, though, so it reads the page path from a header.
    url.search = `?path=${encodeURIComponent(pathname + search)}`;
    const headers = new Headers(request.headers);
    headers.set(MARKDOWN_PATH_HEADER, pathname + search);
    return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
    // Pages only: never API routes, Next internals or files with an extension (images, robots.txt, ...).
    matcher: ['/((?!api/|_next/|.*\\..*).*)'],
};
