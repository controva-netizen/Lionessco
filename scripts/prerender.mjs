// Runs after the build: writes ready-made HTML for every page, plus sitemap.xml.
// Usage: node scripts/prerender.mjs [site folder] [server build folder]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const siteDir = path.resolve(process.argv[2] ?? 'dist');
const serverDir = path.resolve(process.argv[3] ?? 'dist-ssr');

const { render, renderHead, pageUrl, PAGES, NOT_FOUND } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
);

const template = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8');
const headMarker = /<!--seo-start-->[\s\S]*?<!--seo-end-->/;
const rootMarker = '<div id="root"></div>';

if (!headMarker.test(template) || !template.includes(rootMarker)) {
  throw new Error('index.html is missing the seo-start/seo-end comments or the empty root element.');
}

for (const page of [...PAGES, NOT_FOUND]) {
  // Replacement functions stop "$" in page text (prices) being treated as a pattern.
  const html = template
    .replace(headMarker, () => renderHead(page))
    .replace(rootMarker, () => `<div id="root" data-page="${page.path}">${render(page.path)}</div>`);
  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`;
  fs.writeFileSync(path.join(siteDir, file), html);
  console.log(`pre-rendered ${page.path} -> ${file}`);
}

const urls = PAGES.map((page) => `  <url>\n    <loc>${pageUrl(page)}</loc>\n  </url>`).join('\n');
fs.writeFileSync(
  path.join(siteDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
console.log(`sitemap.xml lists ${PAGES.length} pages`);
