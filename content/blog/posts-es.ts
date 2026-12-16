/**
 * Spanish versions of the blog posts, keyed by the English post's slug. Shown when the visitor picks Spanish.
 *
 * The text lives in posts-es.json (since 2026-12-15) so the n8n "XTEK · Blog SEO" workflow can add the
 * Spanish version of each new post through GitHub, the same way it adds the English one to posts.json.
 * Every post should have both languages with the same structure and the same internal links.
 * Posts without an entry here are shown in English with a short "only in English" note.
 */
import stored from './posts-es.json';

export interface SpanishPost {
    title: string;
    description: string;
    tags: string[];
    takeaways?: string[];
    content: string; // HTML
}

export const postsEs: Record<string, SpanishPost> = stored;
