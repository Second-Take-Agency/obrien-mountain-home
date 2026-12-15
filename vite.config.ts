import { defineConfig, transformWithEsbuild, type Plugin } from "vite";
import { readFileSync } from "fs";
// Trigger rebuild
import react from "@vitejs/plugin-react-swc";
import path from "path";

/**
 * `virtual:blog-index`: every blog post minus its body text.
 *
 * src/data/blogs.ts holds the full HTML of every post (~540 KB) and the publishing
 * robot writes to it directly, so it stays the one source. Pages that only show
 * article cards (homepage, service pages, city pages, blog hub) import this
 * index instead, so they no longer download every post's text. Only a blog post
 * page loads the full file.
 */
function blogIndex(): Plugin {
  const VIRTUAL_ID = "virtual:blog-index";
  const RESOLVED_ID = "\0" + VIRTUAL_ID;
  const blogsFile = path.resolve(__dirname, "src/data/blogs.ts");
  return {
    name: "blog-index",
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },
    async load(id) {
      if (id !== RESOLVED_ID) return;
      this.addWatchFile(blogsFile);
      const { code } = await transformWithEsbuild(readFileSync(blogsFile, "utf8"), blogsFile, {
        loader: "ts",
        format: "esm",
      });
      // blogs.ts has no imports, so it can run on its own. The timestamp keeps
      // Node from reusing a cached copy after the file changes in dev.
      const url =
        "data:text/javascript;base64," +
        Buffer.from(`${code}\n// ${Date.now()}`).toString("base64");
      let mod: { blogs: Array<Record<string, unknown>>; formatReadTime: (...a: unknown[]) => string };
      try {
        mod = await import(url);
      } catch (err) {
        throw new Error(
          `blog-index: couldn't load src/data/blogs.ts on its own (does it import something now?): ${err}`,
        );
      }
      const summaries = mod.blogs.map(({ content: _content, keywords: _keywords, ...rest }) => rest);
      return [
        `export const blogIndex = ${JSON.stringify(summaries)};`,
        `export const formatReadTime = ${mod.formatReadTime.toString()};`,
      ].join("\n");
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    allowedHosts: [".modal.host"],
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), blogIndex()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
