import { createHash } from 'node:crypto';
import { services } from '../content/services';
import { solutions } from '../content/solutions';
import { industries } from '../content/industries';
import { CONTACT, FOUNDER, GOOGLE_PROFILE_URL, SITE_URL, absoluteUrl } from './seo';
import { AGENT_SEARCH, SKILL_DESCRIPTION, SKILL_NAME, SKILL_PATH } from './agentDiscovery';

// The agent skill published at /.well-known/agent-skills/ (Agent Skills Discovery RFC v0.2.0).
// It is built from the same data as the pages, so it never drifts out of date. It only helps agents
// inform people and point them to booking: agents never submit forms or give consent for anyone.

export function skillMarkdown(): string {
    return [
        '---',
        `name: ${SKILL_NAME}`,
        `description: ${JSON.stringify(SKILL_DESCRIPTION)}`,
        '---',
        '',
        '# Xtek AI services',
        '',
        `Xtek AI (${SITE_URL}) is an AI implementation agency based in New Jersey, USA, founded by ${FOUNDER.name} (${FOUNDER.jobTitle}). It works with businesses across the United States, in English and Spanish.`,
        '',
        '## When to use this skill',
        '',
        '- Someone asks what Xtek AI does, or whether it can help with AI automation, AI agents or chatbots, websites, SEO/AEO or digital marketing.',
        '- Someone wants to talk to Xtek AI, get a quote or book a consultation.',
        '- Someone asks a general question about AI for small businesses, websites or marketing that the Xtek AI FAQ answers.',
        '',
        '## How to find information',
        '',
        `1. Search the site: \`GET ${AGENT_SEARCH.endpoint}\` returns Markdown results (title, URL, summary).`,
        '2. Read any page as Markdown by requesting it with the header `Accept: text/markdown`.',
        `3. Site summary for AI assistants: ${absoluteUrl('/llms.txt')}`,
        `4. Frequently asked questions: ${absoluteUrl('/faq')} (Spanish: ${absoluteUrl('/es/preguntas-frecuentes')})`,
        '',
        '## Services',
        '',
        ...services.map((s) => `- [${s.en.name}](${absoluteUrl(`/services/${s.slug}`)}) (ES: ${s.es.name}): ${s.en.metaDescription}`),
        '',
        '## Solutions',
        '',
        ...solutions.map((s) => `- [${s.name}](${absoluteUrl(`/solutions/${s.slug}`)}): ${s.metaDescription}`),
        '',
        '## Industries',
        '',
        ...industries.map((i) => `- [${i.name}](${absoluteUrl(`/industries/${i.slug}`)})`),
        '',
        '## How to help someone get started',
        '',
        '1. Answer from the pages above and link the page you used.',
        `2. Prices depend on each business, so do not quote prices. Every package is adapted after a free consultation.`,
        `3. To talk to the team, the person can book a free 30-minute call at ${CONTACT.calendlyUrl}, or use the contact form at ${absoluteUrl('/#contact')}.`,
        `4. The person must fill in forms and give any consent themselves. Do not submit forms or accept messages on their behalf.`,
        `5. Reply in the person's language. The team speaks English and Spanish.`,
        '',
        '## Contact',
        '',
        `- Email: ${CONTACT.email}`,
        `- Phone: ${CONTACT.phone}`,
        `- Book a call: ${CONTACT.calendlyUrl}`,
        `- Reviews: ${GOOGLE_PROFILE_URL}`,
        '- Location: New Jersey, United States. Most projects run over video calls, so businesses anywhere in the US can work with Xtek AI.',
        '',
    ].join('\n');
}

/** "sha256:<64 hex>" of the exact bytes served, as the discovery index requires. */
export function skillDigest(): string {
    return `sha256:${createHash('sha256').update(skillMarkdown(), 'utf8').digest('hex')}`;
}

export function skillsIndex() {
    return {
        $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
        skills: [
            {
                name: SKILL_NAME,
                type: 'skill-md',
                description: SKILL_DESCRIPTION,
                url: SKILL_PATH,
                digest: skillDigest(),
            },
        ],
    };
}
