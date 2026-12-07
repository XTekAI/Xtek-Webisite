import { NextRequest } from 'next/server';
import { searchSite } from '../../../../lib/siteSearch';
import { AGENT_SEARCH, markdownHeaders } from '../../../../lib/agentDiscovery';

export const dynamic = 'force-dynamic';

// Search for agents: GET /.well-known/search?q=... (rewrite in next.config.ts) returns Markdown results,
// so agents can search the whole site instead of crawling it.

const markdown = (body: string, status = 200, extra: Record<string, string> = {}) =>
    new Response(body, { status, headers: { ...markdownHeaders(body, extra), 'Access-Control-Allow-Origin': '*' } });

export function GET(request: NextRequest) {
    const query = (request.nextUrl.searchParams.get('q') ?? '').trim().slice(0, 200);
    if (!query) {
        return markdown(
            `# Search results for: (empty query)\n\nAdd a query with the \`q\` parameter, for example \`${AGENT_SEARCH.endpoint.replace('{query}', 'ai+chatbot')}\`.\n`,
            400,
        );
    }

    const results = searchSite(query);
    const lines = [`# Search results for: ${query}`, ''];
    if (results.length === 0) {
        lines.push('No pages matched. Try fewer or more general words, in English or Spanish.', '');
    } else {
        results.forEach((r, i) => {
            lines.push(`## ${i + 1}. [${r.title}](${r.url})`, '', r.summary, '', `URL: ${r.url}`, `Relevance: ${r.score}`, '');
        });
    }
    lines.push('Read any result as Markdown by requesting its URL with the header `Accept: text/markdown`.', '');
    return markdown(lines.join('\n'), 200, { 'Cache-Control': 'public, max-age=300' });
}
