import { SITE_NAME } from '../../../../lib/seo';

export const dynamic = 'force-static';

// Personal Agent Protocol discovery (https://personalagentprotocol.org/docs/spec, section 3), served at
// /.well-known/poppy.json (rewrite in next.config.ts). A website-only declaration: personal agents may
// browse the public site as signed-out visitors. There is no sign-in, API or agent endpoint to declare,
// so there is no auth block.
export function GET() {
    return Response.json(
        {
            protocol_version: '1.0',
            organization: { name: SITE_NAME, domain: 'xtekai.com' },
            web: {},
        },
        { headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } },
    );
}
