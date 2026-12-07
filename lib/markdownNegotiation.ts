// Used by proxy.ts, so it must stay free of imports (the proxy runs on every page request).

/** Set on the request the Markdown route makes for a page's HTML, so proxy.ts never rewrites it again. */
export const MARKDOWN_LOOP_HEADER = 'x-agent-markdown';

/** Internal route that converts a page to Markdown (app/api/agent-markdown/route.ts). */
export const MARKDOWN_ROUTE = '/api/agent-markdown';

/** Carries the requested page path from proxy.ts to the Markdown route. */
export const MARKDOWN_PATH_HEADER = 'x-agent-markdown-path';

/**
 * True when the Accept header asks for Markdown at least as much as for HTML. Browsers never list
 * text/markdown, so they always get HTML.
 */
export function prefersMarkdown(accept: string | null): boolean {
    if (!accept) return false;
    const weight = (type: string) => {
        for (const part of accept.toLowerCase().split(',')) {
            const [mediaType, ...params] = part.trim().split(';');
            if (mediaType.trim() !== type) continue;
            const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
            const value = q ? Number(q.slice(2)) : 1;
            return Number.isFinite(value) ? value : 0;
        }
        return -1;
    };
    const markdown = weight('text/markdown');
    return markdown > 0 && markdown >= weight('text/html');
}
