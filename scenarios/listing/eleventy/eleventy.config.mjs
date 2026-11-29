import path from "node:path";
import footnote from "markdown-it-footnote";
const COLS = ["guides", "notes", "posts", "refs"];
export default function (eleventyConfig) {
  eleventyConfig.amendLibrary("md", (md) => md.use(footnote));
  eleventyConfig.addPassthroughCopy({ [path.join(import.meta.dirname, "static")]: "." });
  eleventyConfig.setUseGitIgnore(false);
  eleventyConfig.setQuietMode(true);
  // One collection per folder, sorted once by weight, highest first. Each folder's data file sets `col`.
  for (const c of COLS) {
    eleventyConfig.addCollection(c, (api) =>
      api.getAll().filter((p) => p.data.col === c && p.data.weight !== undefined).sort((a, b) => b.data.weight - a.data.weight),
    );
  }
  // The five highest-weight pages, not counting this page.
  eleventyConfig.addFilter("moreIn", (pages, url) => pages.slice(0, 6).filter((p) => p.url !== url).slice(0, 5));
  eleventyConfig.addFilter("ascending", (pages) => pages.slice().reverse());
  return { markdownTemplateEngine: false, htmlTemplateEngine: false };
}
