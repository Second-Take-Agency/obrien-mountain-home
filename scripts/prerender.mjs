// Build step 3 of 3 (after `vite build` and the SSR build of src/entry-server.tsx).
// Renders every route to its own static HTML file in dist/, so each URL is served
// with its own title, description, canonical, structured data and body text.
//
// Output layout matches vercel.json "cleanUrls": /about -> dist/about.html,
// /services/decking -> dist/services/decking.html, / -> dist/index.html.
// A route that fails to render keeps the plain SPA shell, so a bad page can never
// break the deploy or take the site down; failures are listed at the end.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(process.cwd());
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (template.includes('data-prerendered')) throw new Error('prerender: dist/index.html is already prerendered. Run the full "npm run build" again.');
const { render, listRoutes } = await import(pathToFileURL(ssrEntry).href);

// Strip the homepage fallback tags (all marked data-rh="true") before adding the
// page's own, so each page ends up with exactly one set.
const baseHead = template.replace(/^\s*<title>[\s\S]*?<\/title>\s*$/m, '').replace(/^\s*<(meta|link)[^>]*data-rh="true"[^>]*>\s*$/gm, '');
// Greedy on purpose: the skeleton inside #root has nested divs, and #root is the
// last element in <body> (Vite moves the module script into <head>).
const ROOT_RE = /<div id="root">[\s\S]*<\/div>(?=\s*<\/body>)/;
if (!ROOT_RE.test(baseHead)) throw new Error('prerender: could not find <div id="root"> in dist/index.html');

const fileFor = route => (route === '/' ? 'index.html' : `${route.replace(/^\//, '')}.html`);

const failures = [];
const noindex = new Set();
let ok = 0;
const routes = [...new Set(listRoutes())];
for (const route of routes) {
  try {
    const { html, head } = await render(route);
    if (/name="robots"[^>]*noindex/.test(head)) noindex.add(route);
    const page = baseHead
      .replace('</head>', `${head}\n  </head>`)
      .replace(ROOT_RE, `<div id="root" data-prerendered="true">${html}</div>\n    `);
    const out = path.join(dist, fileFor(route));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, page);
    ok++;
  } catch (err) {
    failures.push(`${route}: ${err?.message ?? err}`);
    if (route !== '/') {
      const out = path.join(dist, fileFor(route));
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, template);
    }
  }
}

// Real 404 page: served by Vercel with a 404 status for unknown URLs.
try {
  const { html, head } = await render('/__not-found__');
  fs.writeFileSync(
    path.join(dist, '404.html'),
    baseHead.replace('</head>', `${head}\n  </head>`).replace(ROOT_RE, `<div id="root">${html}</div>\n    `),
  );
} catch (err) {
  failures.push(`404 page: ${err?.message ?? err}`);
  fs.writeFileSync(path.join(dist, '404.html'), template);
}

// Sitemap safety net: public/sitemap.xml (copied into dist/ by Vite) is the
// record, kept up to date by hand and by the blog robot. Any indexable route it
// is missing gets appended to the deployed copy, so a new page is never left out.
const sitemapPath = path.join(dist, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  let sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const listed = new Set([...sitemap.matchAll(/<loc>https:\/\/obrienmountainhome\.com([^<]*)<\/loc>/g)].map(m => m[1] || '/'));
  const today = new Date().toISOString().slice(0, 10);
  const missing = routes.filter(r => !listed.has(r) && !noindex.has(r));
  if (missing.length) {
    const entries = missing.map(r => `  <url>\n    <loc>https://obrienmountainhome.com${r === '/' ? '/' : r}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n');
    sitemap = sitemap.replace('</urlset>', `${entries}\n</urlset>`);
    fs.writeFileSync(sitemapPath, sitemap);
    console.warn(`prerender: added ${missing.length} route(s) missing from public/sitemap.xml: ${missing.join(', ')}`);
  }
}

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerender: ${ok}/${routes.length} routes rendered to static HTML`);
if (failures.length) {
  console.warn(`prerender: ${failures.length} route(s) fell back to the SPA shell:\n  ${failures.join('\n  ')}`);
}
