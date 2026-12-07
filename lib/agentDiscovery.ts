import { SITE_URL } from './seo';

// One place for everything the site tells AI agents about itself: robots.txt, the Markdown version
// of each page, the site search, the agent skill and the /.well-known files all read from here.

/** Our AI usage preferences (Content Signals): be found in search, be used in AI answers, and in training. */
export const CONTENT_SIGNAL = 'search=yes, ai-input=yes, ai-train=yes';

export { MARKDOWN_LOOP_HEADER, MARKDOWN_PATH_HEADER } from './markdownNegotiation';

/** Site search for agents: GET /.well-known/search?q=... returns Markdown results. */
export const SEARCH_PATH = '/.well-known/search';
export const AGENT_SEARCH = {
    instructions:
        'Search this site with the endpoint below instead of crawling it. Results are Markdown with a title, URL and summary for each page. Every page also returns Markdown when requested with Accept: text/markdown.',
    endpoint: `${SITE_URL}${SEARCH_PATH}?q={query}`,
    method: 'GET',
    documentation: `${SITE_URL}/.well-known/agent-skills/xtek-ai-services/SKILL.md`,
};

/** The agent skill published in /.well-known/agent-skills/. */
export const SKILL_NAME = 'xtek-ai-services';
export const SKILL_PATH = `/.well-known/agent-skills/${SKILL_NAME}/SKILL.md`;
export const SKILL_DESCRIPTION =
    'Learn what Xtek AI (AI automation, AI agents, websites and AEO marketing agency in New Jersey, USA) offers, answer questions about its services in English or Spanish, and send people to book a free consultation.';

/** Front matter for Markdown responses: page title and description plus the search-for-agents block. */
export function agentFrontMatter(fields: { title?: string; description?: string; url?: string }): string {
    const quote = (value: string) => JSON.stringify(value);
    const lines = ['---'];
    if (fields.title) lines.push(`title: ${quote(fields.title)}`);
    if (fields.description) lines.push(`description: ${quote(fields.description)}`);
    if (fields.url) lines.push(`url: ${quote(fields.url)}`);
    lines.push(
        'agent:',
        `  instructions: ${quote(AGENT_SEARCH.instructions)}`,
        `  endpoint: ${quote(AGENT_SEARCH.endpoint)}`,
        `  method: ${quote(AGENT_SEARCH.method)}`,
        `  documentation: ${quote(AGENT_SEARCH.documentation)}`,
        '---',
        '',
    );
    return lines.join('\n');
}

/** Headers shared by every Markdown response. */
export function markdownHeaders(body: string, extra: Record<string, string> = {}): Record<string, string> {
    return {
        'Content-Type': 'text/markdown; charset=utf-8',
        Vary: 'Accept',
        'Content-Signal': CONTENT_SIGNAL,
        // Rough token count (about 4 characters per token), so agents can budget their context.
        'x-markdown-tokens': String(Math.ceil(body.length / 4)),
        ...extra,
    };
}
