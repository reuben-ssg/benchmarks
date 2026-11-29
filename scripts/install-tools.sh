#!/bin/bash
# Installs the pinned hyperfine, Hugo, Zola and mdBook release binaries into one folder, on Linux (x86-64),
# macOS (Apple silicon) or Windows (x86-64, in Git Bash). The bench workflow runs it; it works locally too.
# Usage: scripts/install-tools.sh <bin-dir>   (then put <bin-dir> first on PATH)
set -euo pipefail
HYPERFINE=2.0.0
HUGO=0.170.1
ZOLA=0.23.6
MDBOOK=0.5.4

BIN=${1:?usage: install-tools.sh <bin-dir>}
mkdir -p "$BIN"
BIN=$(cd "$BIN" && pwd)
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
cd "$TMP"
gh_dl() { curl -fsSL --retry 3 -o "$2" "https://github.com/$1"; }

case "$(uname -s)" in
  Linux)
    gh_dl "sharkdp/hyperfine/releases/download/v$HYPERFINE/hyperfine-v$HYPERFINE-x86_64-unknown-linux-gnu.tar.gz" hf.tgz
    tar -xzf hf.tgz && cp "hyperfine-v$HYPERFINE-x86_64-unknown-linux-gnu/hyperfine" "$BIN/"
    gh_dl "gohugoio/hugo/releases/download/v$HUGO/hugo_${HUGO}_linux-amd64.tar.gz" hugo.tgz
    tar -xzf hugo.tgz -C "$BIN" hugo
    gh_dl "getzola/zola/releases/download/v$ZOLA/zola-v$ZOLA-x86_64-unknown-linux-gnu.tar.gz" zola.tgz
    tar -xzf zola.tgz -C "$BIN" zola
    gh_dl "rust-lang/mdBook/releases/download/v$MDBOOK/mdbook-v$MDBOOK-x86_64-unknown-linux-gnu.tar.gz" mdbook.tgz
    tar -xzf mdbook.tgz -C "$BIN" mdbook
    ;;
  Darwin)
    gh_dl "sharkdp/hyperfine/releases/download/v$HYPERFINE/hyperfine-v$HYPERFINE-aarch64-apple-darwin.tar.gz" hf.tgz
    tar -xzf hf.tgz && cp "hyperfine-v$HYPERFINE-aarch64-apple-darwin/hyperfine" "$BIN/"
    # Hugo ships macOS only as a universal installer package; take the binary out without installing it.
    gh_dl "gohugoio/hugo/releases/download/v$HUGO/hugo_${HUGO}_darwin-universal.pkg" hugo.pkg
    pkgutil --expand-full hugo.pkg hugo-pkg
    cp "$(find hugo-pkg -type f -name hugo -perm -u+x | head -n 1)" "$BIN/hugo"
    gh_dl "getzola/zola/releases/download/v$ZOLA/zola-v$ZOLA-aarch64-apple-darwin.tar.gz" zola.tgz
    tar -xzf zola.tgz -C "$BIN" zola
    gh_dl "rust-lang/mdBook/releases/download/v$MDBOOK/mdbook-v$MDBOOK-aarch64-apple-darwin.tar.gz" mdbook.tgz
    tar -xzf mdbook.tgz -C "$BIN" mdbook
    ;;
  MINGW* | MSYS* | CYGWIN*)
    unzip_to() { 7z x -y -o"$2" "$1" > /dev/null; }
    gh_dl "sharkdp/hyperfine/releases/download/v$HYPERFINE/hyperfine-v$HYPERFINE-x86_64-pc-windows-msvc.zip" hf.zip
    unzip_to hf.zip . && cp "hyperfine-v$HYPERFINE-x86_64-pc-windows-msvc/hyperfine.exe" "$BIN/"
    gh_dl "gohugoio/hugo/releases/download/v$HUGO/hugo_${HUGO}_windows-amd64.zip" hugo.zip
    unzip_to hugo.zip hugo && cp hugo/hugo.exe "$BIN/"
    gh_dl "getzola/zola/releases/download/v$ZOLA/zola-v$ZOLA-x86_64-pc-windows-msvc.zip" zola.zip
    unzip_to zola.zip zola && cp zola/zola.exe "$BIN/"
    gh_dl "rust-lang/mdBook/releases/download/v$MDBOOK/mdbook-v$MDBOOK-x86_64-pc-windows-msvc.zip" mdbook.zip
    unzip_to mdbook.zip mdbook && cp mdbook/mdbook.exe "$BIN/"
    ;;
  *)
    echo "unsupported platform: $(uname -s)" >&2
    exit 1
    ;;
esac
ls "$BIN"
