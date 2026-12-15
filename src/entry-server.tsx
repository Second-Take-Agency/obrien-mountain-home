// Build-time prerender entry. scripts/prerender.mjs imports the SSR build of
// this file and renders every route to static HTML, so crawlers that do not run
// JavaScript (Bing, ChatGPT, Perplexity, social previews) see each page's own
// title, text and structured data instead of the homepage shell.
import React from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Writable } from 'node:stream';
import { AppProviders, AppRoutes } from './App';
import { services } from './data/services';
import { locations } from './data/locations';
import { blogIndex as blogs } from './data/blogIndex';
import { portfolioProjects } from './data/portfolio';

export function listRoutes(): string[] {
  const statics = [
    '/', '/about', '/blog', '/portfolio', '/services', '/locations', '/contact',
    '/resources', '/redding-deck-permit-guide', '/fire-hardening-checklist', '/privacy-policy', '/terms',
  ];
  return [
    ...statics,
    ...services.map(s => `/services/${s.slug}`),
    ...locations.map(l => `/locations/${l.slug}`),
    ...blogs.map(b => `/blog/${b.slug}`),
    ...portfolioProjects.filter(p => p.slug).map(p => `/portfolio/${p.slug}`),
  ];
}

type HelmetData = { toString(): string };
export type RenderResult = { html: string; head: string };

export function render(url: string): Promise<RenderResult> {
  const helmetContext: { helmet?: Record<string, HelmetData> } = {};
  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _enc, cb) { html += chunk.toString(); cb(); },
    });
    sink.on('finish', () => {
      const h = helmetContext.helmet;
      const head = h ? ['title', 'meta', 'link', 'script'].map(k => h[k]?.toString() ?? '').join('\n') : '';
      resolve({ html, head });
    });
    const stream = renderToPipeableStream(
      <React.StrictMode>
        <AppProviders helmetContext={helmetContext}>
          <StaticRouter location={url}>
            <AppRoutes />
          </StaticRouter>
        </AppProviders>
      </React.StrictMode>,
      {
        // Wait for every lazy route chunk and Suspense boundary, so the HTML is
        // the finished page, not the loading fallback.
        onAllReady() { stream.pipe(sink); },
        onShellError: reject,
        onError(err) { reject(err); },
      },
    );
    setTimeout(() => { stream.abort(); reject(new Error(`Timed out rendering ${url}`)); }, 20000);
  });
}
