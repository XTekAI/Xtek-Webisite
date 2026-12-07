import { CONTENT_SIGNAL } from '../../lib/agentDiscovery';
import { SITE_URL } from '../../lib/seo';

export const dynamic = 'force-static';

// robots.txt is written by hand (not app/robots.ts) because Next's robots helper cannot output the
// Content-Signal directive (https://contentsignals.org), which declares how AI may use the content.
//
// Search engines and AI assistants are welcome to read and cite the public site. They are listed by name
// so the policy is explicit; /api/ (form endpoints) is not content and stays out of every index.
const AI_CRAWLERS = [
    'GPTBot', // OpenAI (training)
    'OAI-SearchBot', // ChatGPT search
    'ChatGPT-User', // ChatGPT browsing on behalf of a user
    'ClaudeBot', // Anthropic
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot', // Perplexity
    'Perplexity-User',
    'Google-Extended', // Gemini / AI Overviews grounding
    'Applebot-Extended', // Apple Intelligence
    'Bingbot', // Bing and Copilot
    'CCBot', // Common Crawl (used by many AI models)
    'meta-externalagent', // Meta AI
];

export function GET() {
    const rules = [`Content-Signal: ${CONTENT_SIGNAL}`, 'Allow: /', 'Disallow: /api/'];
    const body = [
        '# Content Signals (https://contentsignals.org): search=yes allows search indexing, ai-input=yes allows',
        '# use in AI answers (retrieval and grounding), ai-train=yes allows AI model training.',
        '',
        'User-Agent: *',
        ...rules,
        '',
        ...AI_CRAWLERS.map((bot) => `User-Agent: ${bot}`),
        ...rules,
        '',
        `Host: ${SITE_URL}`,
        `Sitemap: ${SITE_URL}/sitemap.xml`,
        '',
    ].join('\n');

    return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
