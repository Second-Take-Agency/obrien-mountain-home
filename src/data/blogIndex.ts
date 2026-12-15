import type { BlogPost } from './blogs';

/**
 * Blog post summaries (no body text), for anything that lists posts.
 * Generated at build time from blogs.ts by the blog-index plugin in vite.config.ts.
 * Import `blogs` from './blogs' only where the full article text is needed.
 */
export { blogIndex, formatReadTime } from 'virtual:blog-index';
export type BlogSummary = Omit<BlogPost, 'content' | 'keywords'>;
