import { services } from '../content/services';
import { solutions } from '../content/solutions';
import { industries } from '../content/industries';
import { serviceAreas } from '../content/service-areas';
import { getAllPosts } from './blogLoader';
import { faqCategories } from '../content/faq';
import { absoluteUrl } from './seo';

// Site search for agents (/.well-known/search?q=...). A small keyword index built from the same data
// as the pages, in English and Spanish, so a question in either language finds the right page.

interface SearchDoc {
    title: string;
    url: string;
    summary: string;
    /** Extra text that is searched but not shown. */
    body: string;
}

const stripHtml = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');

const normalize = (text: string) =>
    text
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();

// Words too common to rank on, in both languages.
const STOPWORDS = new Set(
    'a an and are as at be by can de do does el en es for from how i in is it la las los me mi my of on or para por que the to un una what with y you your'.split(' '),
);

function buildIndex(): SearchDoc[] {
    const docs: SearchDoc[] = [
        {
            title: 'Xtek AI: AI automation, AI agents, websites and AEO marketing',
            url: absoluteUrl('/'),
            summary: 'Home page: overview of Xtek AI services, client results, frequently asked questions and the contact form.',
            body: 'agency new jersey contact form free consultation',
        },
        {
            title: 'Frequently Asked Questions',
            url: absoluteUrl('/faq'),
            summary: 'Detailed answers about websites, SEO, AEO, AI chatbots, automation and digital marketing for small businesses.',
            body: faqCategories.flatMap((c) => [c.en.title, ...c.items.flatMap((i) => [i.en.q, i.en.a])]).join(' '),
        },
        {
            title: 'Preguntas frecuentes (español)',
            url: absoluteUrl('/es/preguntas-frecuentes'),
            summary: 'Respuestas sobre páginas web, SEO, AEO, chatbots de IA, automatización y marketing digital para negocios pequeños, en español.',
            body: faqCategories.flatMap((c) => [c.es.title, ...c.items.flatMap((i) => [i.es.q, i.es.a])]).join(' '),
        },
        {
            title: 'All services',
            url: absoluteUrl('/services'),
            summary: 'Every Xtek AI service on one page: growth audit, admin automation, AI agents and chatbots, digital marketing and AEO, web design and content creation.',
            body: 'services list all services what we do pricing packages',
        },
        {
            title: 'About Xtek AI',
            url: absoluteUrl('/about'),
            summary: 'Our story, how we work and who we work with. A New Jersey team building websites, AI agents and automations for local businesses, in English and Spanish.',
            body: 'about us story team founder Lisandro Orellana New Jersey bilingual',
        },
        {
            title: 'Success Stories',
            url: absoluteUrl('/stories'),
            summary: 'Real client projects: booking systems, AI agents, websites and loyalty apps.',
            body: 'case studies results clients portfolio examples',
        },
        {
            title: 'Digital Products',
            url: absoluteUrl('/products'),
            summary: 'Subscription apps for local businesses: MyLoyalink loyalty cards for Apple Wallet and Google Wallet, and a digital menu for restaurants.',
            body: 'myloyalink loyalty app wallet digital menu restaurant',
        },
        {
            title: 'Next Horizon',
            url: absoluteUrl('/next-horizon'),
            summary: 'Closed-loop internal platform with departmental silos, private AI and unified meetings for government, healthcare and corporate teams.',
            body: 'private ai internal platform government healthcare corporate',
        },
        { title: 'Blog', url: absoluteUrl('/blog'), summary: 'Articles on AI automation and digital marketing.', body: 'articles news' },
        { title: 'Privacy Policy', url: absoluteUrl('/privacy'), summary: 'How Xtek AI collects, uses and protects personal data.', body: 'privacy data ccpa privacidad' },
        { title: 'Terms and Conditions', url: absoluteUrl('/terms'), summary: 'Terms for using the Xtek AI website and services.', body: 'terms conditions terminos' },
        { title: 'SMS Terms', url: absoluteUrl('/sms-terms'), summary: 'Text-message program terms: opt-in, STOP and HELP, message rates.', body: 'sms text messages stop help' },
    ];

    for (const s of services) {
        docs.push({
            title: s.en.name,
            url: absoluteUrl(`/services/${s.slug}`),
            summary: s.en.metaDescription,
            body: [s.serviceType, s.en.h1, s.en.intro, s.es.name, s.es.h1, s.es.intro, s.es.metaDescription,
                ...s.en.includes.map((i) => `${i.title} ${i.text}`), ...s.es.includes.map((i) => `${i.title} ${i.text}`),
                ...s.en.faqs.map((f) => `${f.q} ${f.a}`), ...s.es.faqs.map((f) => `${f.q} ${f.a}`)].join(' '),
        });
    }
    for (const s of solutions) {
        docs.push({
            title: s.name,
            url: absoluteUrl(`/solutions/${s.slug}`),
            summary: s.metaDescription,
            body: [s.heroTitle, s.heroSub, ...s.intro, ...s.includes, ...s.keywords, ...s.faqs.map((f) => `${f.q} ${f.a}`)].join(' '),
        });
    }
    for (const i of industries) {
        docs.push({
            title: i.name,
            url: absoluteUrl(`/industries/${i.slug}`),
            summary: i.metaDescription,
            body: [i.short, i.audience, i.heroTitle, ...i.intro, ...i.painPoints, ...i.keywords, ...i.faqs.map((f) => `${f.q} ${f.a}`)].join(' '),
        });
    }
    for (const a of serviceAreas) {
        docs.push({
            title: a.metaTitle,
            url: absoluteUrl(`/service-areas/${a.id}`),
            summary: a.metaDescription,
            body: [a.name, a.state, ...a.towns, ...a.intro, ...a.service_keywords].join(' '),
        });
    }
    for (const p of getAllPosts()) {
        docs.push({
            title: p.title,
            url: absoluteUrl(`/blog/${p.slug}`),
            summary: p.seoDescription,
            body: [...p.tags, stripHtml(p.content)].join(' '),
        });
    }
    return docs;
}

interface IndexedDoc extends SearchDoc {
    words: { title: string[]; summary: string[]; body: string[] };
}

let index: IndexedDoc[] | null = null;
function getIndex(): IndexedDoc[] {
    index ??= buildIndex().map((d) => ({
        ...d,
        words: {
            title: normalize(d.title).split(' '),
            summary: normalize(d.summary).split(' '),
            body: normalize(d.body).split(' '),
        },
    }));
    return index;
}

/** A word matches a query term when it is the same word or starts with it ("automat" finds "automation"). */
const hits = (words: string[], term: string) =>
    words.reduce((n, w) => n + (w === term || (term.length >= 4 && w.startsWith(term)) ? 1 : 0), 0);

export function searchSite(query: string, limit = 10) {
    const terms = [...new Set(normalize(query).split(' '))].filter((t) => t.length >= 2 && !STOPWORDS.has(t));
    if (terms.length === 0) return [];

    return getIndex()
        .map((doc) => {
            let score = 0;
            let matched = 0;
            for (const term of terms) {
                const s =
                    hits(doc.words.title, term) * 6 + hits(doc.words.summary, term) * 3 + Math.min(hits(doc.words.body, term), 5);
                if (s > 0) matched++;
                score += s;
            }
            // Pages that match more of the query's words rank first.
            return { doc, score: score * (matched / terms.length) };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(({ doc, score }) => ({ title: doc.title, url: doc.url, summary: doc.summary, score: Math.round(score * 10) / 10 }));
}
