import { getAllPosts } from '../../lib/blogLoader';
import { serviceAreas } from '../../content/service-areas';
import { industries } from '../../content/industries';
import { solutions } from '../../content/solutions';
import { services } from '../../content/services';
import { CONTACT, SITE_URL, SOCIAL_LINKS, absoluteUrl } from '../../lib/seo';

export const dynamic = 'force-static';

// Plain-text site summary for AI assistants (https://llmstxt.org), generated
// from the same data as the pages so it never drifts out of date.
export function GET() {
    const lines = [
        '# Xtek AI',
        '',
        '> Xtek AI is an AI implementation agency based in New Jersey, USA, founded by Lisandro Orellana (Founder & CEO). We help businesses automate workflows, accounting and admin work, deploy AI agents and chatbots, and grow through AEO (Answer Engine Optimization) marketing, web design and development.',
        '',
        '## Services',
        ...services.map((s) => `- [${s.en.name}](${absoluteUrl(`/services/${s.slug}`)}) - ${s.en.metaDescription}`),
        `- [Digital Products](${absoluteUrl('/products')}) - subscription apps for local businesses: MyLoyalink (https://www.myloyalink.com/en - stamp-based loyalty cards in Apple Wallet and Google Wallet, no app required, from $29/month with a 14-day free trial) and a digital menu for restaurants (in development).`,
        `- [Next Horizon](${absoluteUrl('/next-horizon')}) - closed-loop internal platform with departmental silos, private AI and unified meetings for government, healthcare and corporate teams.`,
        '',
        '## Key pages',
        `- [Home](${SITE_URL}/): overview of services and contact form`,
        `- [All services](${absoluteUrl('/services')}): every service on one page, with the solutions inside each`,
        `- [About Xtek AI](${absoluteUrl('/about')}): our story, how we work and who we work with`,
        `- [Success Stories](${absoluteUrl('/stories')}): real client projects (booking systems, AI agents, websites, loyalty apps)`,
        `- [Blog](${absoluteUrl('/blog')}): articles on AI automation and digital marketing`,
        `- [FAQ](${absoluteUrl('/faq')}): detailed answers about websites, SEO and AI search (AEO), digital marketing, AI chatbots and automation (Spanish version: ${absoluteUrl('/es/preguntas-frecuentes')})`,
        `- [Privacy Policy](${absoluteUrl('/privacy')})`,
        `- [Terms and Conditions](${absoluteUrl('/terms')})`,
        `- [SMS Terms](${absoluteUrl('/sms-terms')}): text-message program terms (opt-in, STOP/HELP, rates)`,
        '',
        '## Service areas',
        ...serviceAreas.map(
            (area) => `- [${area.name}](${absoluteUrl(`/service-areas/${area.id}`)}): ${area.metaTitle}`
        ),
        '',
        '## Solutions (specific automations)',
        ...solutions.map((s) => `- [${s.name}](${absoluteUrl(`/solutions/${s.slug}`)}): ${s.metaDescription}`),
        '',
        '## Industries',
        ...industries.map((i) => `- [${i.name}](${absoluteUrl(`/industries/${i.slug}`)}): ${i.metaDescription}`),
        '',
        '## Blog articles',
        ...getAllPosts().map((post) => `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)})`),
        '',
        '## For AI agents',
        `- Every page returns Markdown when requested with the header Accept: text/markdown.`,
        `- Site search: ${absoluteUrl('/.well-known/search')}?q={query} (Markdown results).`,
        `- Agent skill: ${absoluteUrl('/.well-known/agent-skills/index.json')}`,
        '',
        '## Contact',
        `- Email: ${CONTACT.email}`,
        `- Phone: ${CONTACT.phone}`,
        `- LinkedIn: ${SOCIAL_LINKS.linkedin}`,
        `- Instagram: ${SOCIAL_LINKS.instagram}`,
        `- Facebook: ${SOCIAL_LINKS.facebook}`,
        `- Google Business Profile (client reviews): ${SOCIAL_LINKS.google}`,
        '',
    ];

    return new Response(lines.join('\n'), {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
}
