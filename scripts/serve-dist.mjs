// Local stand-in for Vercel's static serving of dist/, for checking the
// prerendered build: "cleanUrls" (/about -> about.html), real 404s with
// 404.html, and the redirects from vercel.json. `vite preview` cannot do this
// (it falls back to index.html for every path).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const port = Number(process.env.PORT || 4174);
const { redirects = [] } = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain', '.mp4': 'video/mp4', '.json': 'application/json', '.ico': 'image/x-icon' };

const send = (res, status, file) => {
  res.writeHead(status, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
};

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const r = redirects.find(r => r.source === url);
  if (r) { res.writeHead(r.permanent ? 308 : 307, { Location: r.destination }); return res.end(); }
  const clean = url.replace(/\/+$/, '') || '/';
  const candidates = clean === '/' ? ['index.html'] : [clean.slice(1), `${clean.slice(1)}.html`, `${clean.slice(1)}/index.html`];
  for (const c of candidates) {
    const file = path.join(dist, c);
    if (file.startsWith(dist) && fs.existsSync(file) && fs.statSync(file).isFile()) return send(res, 200, file);
  }
  send(res, 404, path.join(dist, '404.html'));
}).listen(port, () => console.log(`Serving dist/ like Vercel on http://localhost:${port}`));
