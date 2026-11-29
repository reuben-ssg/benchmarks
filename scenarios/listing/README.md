# Listing

Every page shows a sidebar of the five highest-weight pages in its collection, each with its title, a link and its description, not counting the page itself.
Every collection (`guides`, `notes`, `posts` and `refs`) gets an index page that lists all its pages in weight order.

The pages are the generated set, unchanged; only the layouts differ from the bare cases.
Highlighting is off for every tool, as in the bare "highlighting off" cases.

## How each tool does it

| Tool | Sidebar | Index pages |
| --- | --- | --- |
| Reuben | The layout loops over `collections[page.collection]`, which `reuben.toml` sorts by `-weight`, and stops after five | A page in each collection loops over `collections.<name>.sort_by("weight")` |
| Hugo | `first 5 (where (first 6 .CurrentSection.RegularPages.ByWeight.Reverse) "RelPermalink" "ne" .RelPermalink)` | Each section's list template ranges over `.RegularPages.ByWeight` |
| Zola | `get_section` of the page's section, which sorts by weight, then its last six reversed, with a `set_global` counter to stop at five, since Zola 0.23's templates have no filter by field | Each section's template loops over `section.pages` |
| Eleventy | One collection per folder, sorted once in the config; a `moreIn` filter takes the first six and drops the page. A page's folder comes from its input path, because Eleventy skips folder data files when `--input` is an absolute path | An `index.njk` per folder loops over its collection |
| Astro | `getStaticPaths` sorts each folder once and hands each page its five as props | A `[col].astro` route lists each folder |
| Jekyll | Each folder is a collection with `sort_by: weight`; the layout takes `slice: -6, 6`, reverses it, and drops the page with `where_exp` | An index page per folder loops over `site.<name>` |

Every tool takes the top six and then drops the current page, so the work per page doesn't grow with the collection.
How each tool gets the sorted collection to each page is its own: Reuben and Hugo sort once and share the result, Eleventy and Astro sort once in JavaScript, and Zola's `get_section` hands each page its section.

## Checking the output

`listing_verify` in `cases.sh` runs after the timed builds at each size.
It fails the run if any tool's guides index doesn't list every guide, or if the first guide's sidebar isn't the five highest-weight guides, highest first.
A template mistake would otherwise build without an error and get timed doing the wrong work.

## Who sits out

- **Starlight** builds its own sidebar from its config, and replacing it means overriding a Starlight component, which no longer measures Starlight's defaults.
- **mdBook** has no template access to other pages' front matter: its `SUMMARY.md` is the only listing it builds.
