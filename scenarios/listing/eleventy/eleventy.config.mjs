import path from "node:path";
import footnote from "markdown-it-footnote";
const COLS = ["guides", "notes", "posts", "refs"];
export default function (eleventyConfig) {
  eleventyConfig.amendLibrary("md", (md) => md.use(footnote));
  eleventyConfig.addPassthroughCopy({ [path.join(import.meta.dirname, "static")]: "." });
  eleventyConfig.setUseGitIgnore(false);
  eleventyConfig.setQuietMode(true);
  // A page's collection is its folder. (Folder data files would say the same, but Eleventy skips them when
  // --input is an absolute path, which is how run.sh calls every tool.)
  const colOf = (inputPath) => {
    const dir = path.basename(path.dirname(inputPath));
    return COLS.includes(dir) ? dir : null;
  };
  eleventyConfig.addFilter("colOf", colOf);
  // One collection per folder, sorted once by weight, highest first.
  for (const c of COLS) {
    eleventyConfig.addCollection(c, (api) =>
      api.getAll().filter((p) => colOf(p.inputPath) === c && p.data.weight !== undefined).sort((a, b) => b.data.weight - a.data.weight),
    );
  }
  // The five highest-weight pages, not counting this page.
  eleventyConfig.addFilter("moreIn", (pages, url) => pages.slice(0, 6).filter((p) => p.url !== url).slice(0, 5));
  eleventyConfig.addFilter("ascending", (pages) => pages.slice().reverse());
  return { markdownTemplateEngine: false, htmlTemplateEngine: false };
}
