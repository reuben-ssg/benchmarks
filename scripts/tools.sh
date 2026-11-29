# Sourced by setup.sh and run.sh after they set $B: platform helpers, and which optional tools are installed.

# On Windows the scripts run in Git Bash, but every timed tool is a native Windows program.
# Native programs don't understand /d/a/... paths, and hyperfine (which runs commands without a shell)
# reads backslashes as escapes, so every path handed to a tool is written D:/a/... instead.
case "$(uname -s)" in
  MINGW* | MSYS* | CYGWIN*) IS_WINDOWS=1 ;;
  *) IS_WINDOWS=0 ;;
esac
native() { if [ "$IS_WINDOWS" = 1 ]; then cygpath -m "$1"; else printf '%s\n' "$1"; fi; }
B=$(native "$B")

# Node tools live in one shared install, tools/node/node_modules (see tools/node/package.json).
# Each case links to it instead of installing again, so no install ever happens inside a timed command.
# They run as `node <entry script>`: that is what each node_modules/.bin link does on macOS and Linux,
# and on Windows .bin holds .cmd shims, which hyperfine can't run without a shell.
NODE_TOOLS=$B/tools/node/node_modules
ELEVENTY=$NODE_TOOLS/@11ty/eleventy/cmd.cjs
ASTRO=$NODE_TOOLS/astro/bin/astro.mjs
# Jekyll runs as `ruby <its executable>` for the same reason (jekyll.bat on Windows),
# found through the `ruby` on PATH, so it is the Jekyll that `bundle install` in tools/ruby put there.
JEKYLL=$(ruby -e 'print Gem.bin_path("jekyll", "jekyll")' 2> /dev/null || true)
[ -n "$JEKYLL" ] && JEKYLL=$(native "$JEKYLL")

have_eleventy() { [ -f "$ELEVENTY" ]; }
have_astro() { [ -f "$ASTRO" ]; }
have_starlight() { have_astro && [ -d "$NODE_TOOLS/@astrojs/starlight" ]; }
have_jekyll() { [ -n "$JEKYLL" ]; }
have_mdbook() { command -v mdbook > /dev/null 2>&1; }
skip_note() { echo "skipping $1: $2 not found"; }

# Scenarios (scenarios/<name>/cases.sh) build feature workloads on the same pages. SCENARIOS picks them:
# unset runs every scenario, an empty value runs none.
if [ -z "${SCENARIOS+x}" ]; then
  SCENARIOS=$(cd "$B/scenarios" && for s in */cases.sh; do printf '%s ' "${s%/cases.sh}"; done)
fi
