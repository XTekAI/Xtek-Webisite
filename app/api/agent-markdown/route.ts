import { NextRequest, NextResponse } from 'next/server';
import { NodeHtmlMarkdown } from 'node-html-markdown';
import { parse } from 'node-html-parser';
import { MARKDOWN_LOOP_HEADER, MARKDOWN_PATH_HEADER, agentFrontMatter, markdownHeaders } from '../../../lib/agentDiscovery';
import { SITE_URL } from '../../../lib/seo';

// Markdown for agents. proxy.ts sends here every page request whose Accept header prefers
// text/markdown (browsers never ask for it, so they keep getting HTML). The page URL stays the same
// for the agent: this route fetches the page's own HTML and converts its main content to Markdown.

export const dynamic = 'force-dynamic';

// Page parts that are not content: scripts, icons, images, forms and decorative elements.
const NOISE = 'script, style, noscript, template, svg, img, picture, video, iframe, form, button, [aria-hidden="true"]';

const converter = new NodeHtmlMarkdown({ bulletMarker: '-', keepDataImages: false });

function text(response: string, status: number) {
    return new NextResponse(response, { status, headers: markdownHeaders(response) });
}

export async function GET(request: NextRequest) {
    const path = request.headers.get(MARKDOWN_PATH_HEADER) ?? request.nextUrl.searchParams.get('path') ?? '/';
    // Same-site paths only, so this can never be used to fetch another website.
    if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\')) {
        return text('# Bad request\n\nThe path must be a page on this site.\n', 400);
    }
    const origin = request.nextUrl.origin;
    const target = new URL(path, origin);
    if (target.origin !== origin) return text('# Bad request\n\nThe path must be a page on this site.\n', 400);

    let page: Response;
    try {
        page = await fetch(target, {
            headers: { accept: 'text/html', [MARKDOWN_LOOP_HEADER]: '1' },
            redirect: 'manual',
            cache: 'no-store',
        });
    } catch {
        return text('# Temporarily unavailable\n\nPlease try again in a moment.\n', 503);
    }

    // Moved pages: send the agent to the new address, which will also answer in Markdown.
    if (page.status >= 300 && page.status < 400) {
        const location = page.headers.get('location');
        if (location) {
            return new NextResponse(null, {
                status: page.status,
                headers: { Location: location, Vary: 'Accept' },
            });
        }
    }

    const html = await page.text();
    const document = parse(html);
    const title = document.querySelector('title')?.text.trim();
    const description = document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim();
    const canonical =
        document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? `${SITE_URL}${target.pathname}`;

    const main = document.querySelector('main') ?? document.querySelector('body') ?? document;
    main.querySelectorAll(NOISE).forEach((node) => node.remove());
    const body = converter
        .translate(main.innerHTML)
        .replace(/\n{3,}/g, '\n\n')
        .trim();

    const markdown = `${agentFrontMatter({ title, description, url: canonical })}${body}\n`;
    const status = page.ok ? 200 : page.status;
    return new NextResponse(markdown, {
        status,
        // Never cached by the CDN: the rewritten URL is the same route for every page, so a shared cache
        // entry could hand one page's Markdown to another page. The page HTML itself stays cached.
        headers: markdownHeaders(markdown, { 'Cache-Control': page.ok ? 'private, max-age=300' : 'no-store' }),
    });
}
