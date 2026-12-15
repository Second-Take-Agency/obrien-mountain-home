/// <reference types="vite/client" />

declare module 'virtual:blog-index' {
  import type { BlogPost } from '@/data/blogs';
  /** Every post without `content` or `keywords`, newest first. Built from blogs.ts. */
  export const blogIndex: Omit<BlogPost, 'content' | 'keywords'>[];
  export const formatReadTime: (readTime: string | number) => string;
}
