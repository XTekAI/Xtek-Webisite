import { skillsIndex } from '../../../../lib/agentSkill';

export const dynamic = 'force-static';

// Served at /.well-known/agent-skills/index.json (rewrite in next.config.ts).
export function GET() {
    return Response.json(skillsIndex(), {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
}
