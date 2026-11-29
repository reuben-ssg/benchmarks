# The listing scenario: every page shows a sidebar of the five highest-weight pages in its collection
# (title, link and description, not counting the page itself), and every collection gets an index page that
# lists all its pages in weight order. The pages are the generated set, unchanged: only the layouts differ from
# the bare cases, so the difference between the two runs is the cost of the listing.
#
# Each tool does it the way its own docs suggest; README.md has the details. Starlight and mdBook sit this
# one out: neither has a template layer that can list a collection on every page.
#
# Sourced by setup.sh (listing_setup <N>) and run.sh (listing_cmds <N>), after scripts/tools.sh and,
# in setup.sh, after the bare case helpers, which it builds on. Highlighting is off for every tool.

LISTING_DIR=$B/scenarios/listing
LISTING_COLS="guides notes posts refs"

listing_setup() {
  local N=$1 d c

  d=cases/listing-reuben-$N
  reuben_case "listing-reuben-$N" "$N-mathtext" off
  # The scenario's layout replaces the bare theme's, and every collection sorts by -weight so the sidebar is
  # the first six pages.
  sed -i.bak "s|^theme = .*|theme = \"$LISTING_DIR/reuben\"|" "$d/reuben.toml" && rm "$d/reuben.toml.bak"
  for c in $LISTING_COLS; do
    printf '\n[collections.%s]\nsort = "-weight"\n' "$c" >> "$d/reuben.toml"
    cat > "$d/content/$c/index.md" <<EOF
---
title: All $c
---
{%
let items = "";
for p in collections.$c.sort_by("weight") {
    if p.path != page.path {
        items += \`<li><a href="\${p.url}">\${escape(p.title)}</a> \${escape(p.description)}</li>\`;
    }
}
%}

{{ raw(\`<ul>\${items}</ul>\`) }}
EOF
  done

  d=cases/listing-hugo-$N
  hugo_case "listing-hugo-$N" "$N" off
  # Sections are on here (the bare case turns them off), so each collection gets a list page.
  printf 'baseURL = "https://example.com/"\ntitle = "Bench"\ndisableKinds = ["taxonomy","term","RSS","sitemap","404","robotsTXT"]\n[markup.highlight]\ncodeFences = false\n' > "$d/hugo.toml"
  cp "$LISTING_DIR/hugo/single.html" "$LISTING_DIR/hugo/list.html" "$d/layouts/_default/"
  for c in $LISTING_COLS; do printf -- '---\ntitle: All %s\n---\n' "$c" > "$d/content/$c/_index.md"; done

  d=cases/listing-zola-$N
  zola_case "listing-zola-$N" "$N" off
  cp "$LISTING_DIR/zola/page.html" "$LISTING_DIR/zola/section.html" "$d/templates/"
  for c in $LISTING_COLS; do printf '+++\ntitle = "All %s"\nsort_by = "weight"\n+++\n' "$c" > "$d/content/$c/_index.md"; done

  if have_eleventy; then
    d=cases/listing-eleventy-$N
    eleventy_case "listing-eleventy-$N" "$N"
    cp "$LISTING_DIR/eleventy/layout.njk" "$d/content/_includes/layout.njk"
    cp "$LISTING_DIR/eleventy/eleventy.config.mjs" "$d/eleventy.config.mjs"
    for c in $LISTING_COLS; do
      printf -- '---\ntitle: All %s\n---\n<ul>{%% for p in collections.%s | ascending %%}<li><a href="{{ p.url }}">{{ p.data.title }}</a> {{ p.data.description }}</li>{%% endfor %%}</ul>\n' "$c" "$c" > "$d/content/$c/index.njk"
    done
  fi

  if have_astro; then
    d=cases/listing-astro-$N
    astro_case "listing-astro-$N" "$N"
    cp "$LISTING_DIR/astro/slug.astro" "$d/src/pages/[...slug].astro"
    cp "$LISTING_DIR/astro/col.astro" "$d/src/pages/[col].astro"
  fi

  if have_jekyll; then
    d=cases/listing-jekyll-$N
    jekyll_case "listing-jekyll-$N" "$N"
    # Jekyll lists pages through collections, which live in _<name> folders.
    printf 'collections:\n' >> "$d/_config.yml"
    for c in $LISTING_COLS; do
      mv "$d/$c" "$d/_$c"
      printf '  %s:\n    output: true\n    permalink: /%s/:name/\n    sort_by: weight\n' "$c" "$c" >> "$d/_config.yml"
      mkdir -p "$d/$c"
      printf -- '---\ntitle: All %s\n---\n<ul>{%% for p in site.%s %%}<li><a href="{{ p.url }}">{{ p.title }}</a> {{ p.description }}</li>{%% endfor %%}</ul>\n' "$c" "$c" > "$d/$c/index.html"
    done
    cp "$LISTING_DIR/jekyll/default.html" "$d/_layouts/default.html"
  fi
}

listing_cmds() {
  local N=$1 c=$B/cases
  cmds+=(
    -n "reuben" "$REUBEN build --root $c/listing-reuben-$N"
    -n "hugo" "hugo --quiet --source $c/listing-hugo-$N --cacheDir $HC"
    -n "zola" "zola --root $c/listing-zola-$N build"
  )
  prep="rm -rf $c/listing-reuben-$N/dist $c/listing-hugo-$N/public $c/listing-zola-$N/public"
  tool_case have_eleventy eleventy "listing-eleventy-$N" _site \
    -n "eleventy" "node $ELEVENTY --quiet --config=$c/listing-eleventy-$N/eleventy.config.mjs --input=$c/listing-eleventy-$N/content --output=$c/listing-eleventy-$N/_site"
  tool_case have_astro astro "listing-astro-$N" "dist .astro node_modules/.astro" \
    -n "astro" "node $ASTRO build --root $c/listing-astro-$N"
  tool_case have_jekyll jekyll "listing-jekyll-$N" _site \
    -n "jekyll" "ruby $JEKYLL build --quiet --disable-disk-cache --source $c/listing-jekyll-$N --destination $c/listing-jekyll-$N/_site"
}

# Checks every tool's output after the timed runs, so a tool that builds without error but renders the wrong
# lists fails the run instead of being timed: the guides index must list every guide, and the first guide's
# sidebar must link to the five highest-weight guides, highest first. Prints what's wrong and returns 1.
listing_verify() {
  local N=$1 c=$B/cases ok=0 t name out guides want got
  guides=$(ls "sets/$N/content/guides" | sort -r | sed 's/\.md$//')
  want=$(printf '%s\n' "$guides" | grep -v '^p00000$' | head -n 5 | tr '\n' ' ')
  for t in reuben:dist hugo:public zola:public eleventy:_site astro:dist jekyll:_site; do
    name=${t%%:*}
    out=$c/listing-$name-$N/${t#*:}
    [ -d "$out" ] || continue
    got=$(grep -o '<li><a' "$out/guides/index.html" 2> /dev/null | wc -l | tr -d ' ')
    if [ "$got" != "$(printf '%s\n' "$guides" | wc -l | tr -d ' ')" ]; then
      echo "listing: $name's guides index lists $got pages" >&2
      ok=1
    fi
    got=$(grep -o '<aside>.*</aside>' "$out/guides/p00000/index.html" 2> /dev/null | grep -oE 'href="/guides/p[0-9]+/"' | sed 's|href="/guides/||; s|/"||' | tr '\n' ' ')
    if [ "$got" != "$want" ]; then
      echo "listing: $name's sidebar on guides/p00000 is [$got], expected [$want]" >&2
      ok=1
    fi
  done
  return $ok
}
