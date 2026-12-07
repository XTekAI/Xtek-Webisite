import { SITE_NAME, SITE_URL, absoluteUrl } from '../../../../lib/seo';
import { SKILL_DESCRIPTION, SKILL_NAME, SKILL_PATH, AGENT_SEARCH } from '../../../../lib/agentDiscovery';
import { FAQ_LAST_UPDATED } from '../../../../content/faq';

export const dynamic = 'force-static';

// AI Catalog (https://github.com/Agent-Card/ai-catalog, v0.9) served at /.well-known/ai-catalog.json
// (rewrite in next.config.ts). It lists only what really exists: the agent skill, the site summary
// for AI assistants and the site search. There is no MCP server or public API to list.
const DOMAIN = 'xtekai.com';

export function GET() {
    const catalog = {
        specVersion: '0.9',
        host: {
            displayName: SITE_NAME,
            identifier: `did:web:${DOMAIN}`,
            documentationUrl: absoluteUrl('/llms.txt'),
        },
        entries: [
            {
                identifier: `urn:air:${DOMAIN}:skills:${SKILL_NAME}`,
                displayName: 'Xtek AI services skill',
                description: SKILL_DESCRIPTION,
                type: 'application/agent-skills+md',
                url: `${SITE_URL}${SKILL_PATH}`,
                tags: ['ai-automation', 'ai-agents', 'web-design', 'aeo', 'digital-marketing', 'new-jersey'],
                updatedAt: `${FAQ_LAST_UPDATED}T00:00:00Z`,
                representativeQueries: [
                    'AI automation agency in New Jersey',
                    'Who can build an AI chatbot or AI receptionist for my small business?',
                    'Agencia de marketing digital e inteligencia artificial que hable español',
                    'How do I get my business to appear in ChatGPT answers?',
                ],
            },
            {
                identifier: `urn:air:${DOMAIN}:site:llms-txt`,
                displayName: 'Xtek AI site summary for AI assistants',
                description: 'Plain-text summary of Xtek AI services, key pages and contact details (llms.txt).',
                type: 'text/plain',
                url: absoluteUrl('/llms.txt'),
                tags: ['llms-txt', 'site-summary'],
                representativeQueries: [
                    'What services does Xtek AI offer?',
                    'Xtek AI contact information',
                    'Where is Xtek AI located?',
                ],
            },
            {
                identifier: `urn:air:${DOMAIN}:site:search`,
                displayName: 'Xtek AI site search for agents',
                description: AGENT_SEARCH.instructions,
                type: 'text/markdown',
                url: AGENT_SEARCH.endpoint,
                tags: ['search', 'markdown'],
                representativeQueries: [
                    'Search the Xtek AI website for AI chatbot pricing questions',
                    'Find Xtek AI pages about websites for small businesses',
                    'Buscar en el sitio de Xtek AI información sobre SEO y AEO',
                ],
            },
        ],
    };
    return Response.json(catalog, {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
}
