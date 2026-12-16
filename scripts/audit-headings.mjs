// Check the HTML returned by the built site. The review also checks the hydrated DOM with Playwright.
// Usage: node scripts/audit-headings.mjs http://localhost:3120
const base = (process.argv[2] || 'http://localhost:3120').replace(/\/$/, '');
const sitemapResponse = await fetch(`${base}/sitemap.xml`);
if (!sitemapResponse.ok) throw new Error(`Sitemap: HTTP ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
const paths = [...new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname).concat([
  '/free-audit', '/auditoria-gratis', '/legal/privacy', '/legal/terms', '/legal/sms-terms',
  '/legal/es/privacidad', '/legal/es/terminos', '/legal/es/terminos-sms', '/__audit_missing_page__',
]))];
const failures = [];
for (const path of paths) {
  const response = await fetch(base + path);
  const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<!--[\s\S]*?-->/gi, '');
  const headings = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(m => ({
    level: Number(m[1]), text: m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(),
  }));
  const errors = [];
  const expected = path === '/__audit_missing_page__' ? 404 : 200;
  if (response.status !== expected) errors.push(`HTTP ${response.status}, expected ${expected}`);
  if (headings.filter(h => h.level === 1).length !== 1) errors.push('Expected exactly one H1');
  if ((html.match(/<main\b/gi) || []).length !== 1) errors.push('Expected exactly one main');
  headings.forEach((h, i) => {
    if (!h.text) errors.push(`Empty H${h.level}`);
    if (i && h.level > headings[i - 1].level + 1) errors.push(`H${headings[i - 1].level} → H${h.level}: ${h.text}`);
  });
  if (errors.length) failures.push({ path, errors });
}
console.log(JSON.stringify({ checked: paths.length, failures }, null, 2));
if (failures.length) process.exitCode = 1;
