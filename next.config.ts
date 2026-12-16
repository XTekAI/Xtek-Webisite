import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: lets a phone on the same Wi-Fi load the dev server (http://10.0.0.97:3000).
  allowedDevOrigins: ["10.0.0.97"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // Link headers (RFC 8288) on every page, so agents find the site's machine-readable resources.
  async headers() {
    return [
      {
        source: "/((?!api/|_next/).*)",
        headers: [
          {
            key: "Link",
            value: [
              '</llms.txt>; rel="describedby"; type="text/plain"',
              '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/json"',
              '</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"',
              '</sitemap.xml>; rel="sitemap"; type="application/xml"',
            ].join(", "),
          },
        ],
      },
    ];
  },
  // Agent discovery files live under /.well-known/ (RFC 8615). They are served by route handlers in
  // app/api/well-known/, because Next does not route folders whose names start with a dot.
  async rewrites() {
    return [
      { source: "/.well-known/agent-skills/index.json", destination: "/api/well-known/agent-skills-index" },
      { source: "/.well-known/agent-skills/xtek-ai-services/SKILL.md", destination: "/api/well-known/agent-skill" },
      { source: "/.well-known/search", destination: "/api/well-known/search" },
      { source: "/.well-known/ai-catalog.json", destination: "/api/well-known/ai-catalog" },
      { source: "/.well-known/poppy.json", destination: "/api/well-known/poppy" },
    ];
  },
  // Off-topic blog posts removed on 2026-11-23. Send their old URLs to the closest page.
  async redirects() {
    const removed: Record<string, string> = {
      "quantum-computing-breakthroughs-2024-the-new-frontiers-in-technology-ai-and-global-regulation": "/blog",
      "the-rising-stars-of-ai-image-generators-a-2026-curated-list": "/blog",
      "aws-ai-factories-a-groundbreaking-leap-in-ai-application-development": "/blog",
      "the-rise-and-thrive-of-the-digital-marketing-agency-scene-in-raleigh-nc": "/services/digital-marketing-aeo",
      "understanding-pydantic-ai-the-revolutionary-python-agent-framework": "/services/ai-agents-chatbots",
      "your-complete-guide-to-digital-marketing-agencies": "/services/digital-marketing-aeo",
      "exploring-the-world-of-effective-context-engineering-for-ai-agents": "/services/ai-agents-chatbots",
      "unveiling-the-value-of-a-digital-marketing-agency": "/services/digital-marketing-aeo",
      // 2026-12-15: same topic as the buyer's guide below, which is more complete (Google: fewer, better posts).
      "the-strategic-guide-to-ai-automation-agencies-transforming-business-operations": "/blog/what-is-the-best-ai-automation-agency-in-new-jersey",
    };
    const old = [
      // Old WordPress feed address that Google still requests (404 before 2026-12-16).
      { source: '/feed', destination: '/blog', permanent: true },
    ];
    return [...old, ...Object.entries(removed).map(([slug, destination]) => ({
      source: `/blog/${slug}`,
      destination,
      permanent: true,
    }))];
  },
};

export default nextConfig;
