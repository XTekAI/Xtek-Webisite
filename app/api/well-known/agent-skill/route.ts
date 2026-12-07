import { skillMarkdown } from '../../../../lib/agentSkill';

export const dynamic = 'force-static';

// Served at /.well-known/agent-skills/xtek-ai-services/SKILL.md (rewrite in next.config.ts).
export function GET() {
    return new Response(skillMarkdown(), {
        headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Access-Control-Allow-Origin': '*' },
    });
}
