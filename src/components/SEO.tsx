import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  /** Pass a single schema object or an array of schema objects for multiple JSON-LD blocks */
  schema?: object | object[];
  /** Set to 'article' for blog posts to add article-specific Open Graph tags */
  ogType?: 'website' | 'article';
  /** ISO date string for blog posts (e.g. "2026-04-20") */
  publishedTime?: string;
  /** ISO date string for last modification — used in BlogPosting schema and article OG */
  modifiedTime?: string;
  /** Override robots meta tag — use "noindex,follow" for legal/utility pages */
  robots?: string;
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonical = "/",
  image = "/images/site/99cdc4bc.jpg",
  schema,
  ogType = 'website',
  publishedTime,
  modifiedTime,
  robots,
}) => {
  const siteName = "O'Brien Mountain Home";
  // Guard against a doubled brand: some page titles (and anything the blog robot
  // generates) may already carry the site name. Matches either apostrophe style.
  const alreadyBranded = /O['’]Brien Mountain Home/.test(title);
  const fullTitle = alreadyBranded ? title : `${title} | ${siteName}`;

  // Google truncates meta descriptions around 155-160 characters. Several data-driven
  // descriptions (blog excerpts, portfolio solutions) run far longer, so trim at a word
  // boundary rather than letting the tail be cut mid-word in the SERP.
  const MAX_DESC = 155;
  const trimmedDescription =
    description.length <= MAX_DESC
      ? description
      : description.slice(0, description.lastIndexOf(' ', MAX_DESC - 1)).replace(/[,;:.\s]+$/, '') + '…';

  const baseUrl = "https://obrienmountainhome.com";
  const fullUrl = canonical.startsWith("http") ? canonical : `${baseUrl}${canonical}`;
  const fullImage = image.startsWith("http") ? image : `${baseUrl}${image}`;

  // Normalise schema to an array so we can render multiple JSON-LD blocks
  const schemas: object[] = schema
    ? Array.isArray(schema)
      ? schema
      : [schema]
    : [];

  // defer={false}: Helmet's default (defer=true) writes the head inside a
  // requestAnimationFrame callback. Browsers do not run rAF in background/hidden
  // tabs, prerendered pages, or many headless crawlers and audit tools, so on a
  // direct load in those contexts the head was never written at all — the page kept
  // index.html's homepage title/description with no canonical or JSON-LD. Writing
  // synchronously on mount works everywhere.
  return (
    <Helmet defer={false}>
      <title>{fullTitle}</title>
      <meta name="description" content={trimmedDescription} />
      <link rel="canonical" href={fullUrl} />
      {robots && <meta name="robots" content={robots} />}

      {/* Open Graph */}
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={trimmedDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={fullImage} />

      {/* Article-specific OG tags (blog posts) */}
      {ogType === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {ogType === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {ogType === 'article' && (
        <meta property="article:author" content="Marcus Crans" />
      )}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={trimmedDescription} />
      <meta name="twitter:image" content={fullImage} />

      {/* JSON-LD Structured Data — one block per schema object */}
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
