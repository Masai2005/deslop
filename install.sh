#!/usr/bin/env bash
# Install the deslop skill for Claude Code (and other agents that read ~/.agents/skills).
#
#   ./install.sh                 copy into ~/.claude/skills/deslop
#   ./install.sh --link          symlink instead (stays updated with `git pull`)
#   ./install.sh --agents        also install into ~/.agents/skills (Codex, Copilot CLI, Gemini CLI)
#   ./install.sh --project DIR   install into DIR/.claude/skills (one project only)
#   ./install.sh --uninstall     remove it from every location above
set -euo pipefail

SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/skills/deslop"
MODE=copy
TARGETS=()
UNINSTALL=0
WANT_AGENTS=0
PROJECT=""

while [ $# -gt 0 ]; do
  case "$1" in
    --link) MODE=link ;;
    --agents) WANT_AGENTS=1 ;;
    --project) PROJECT="${2:?--project needs a directory}"; shift ;;
    --uninstall) UNINSTALL=1 ;;
    -h|--help) sed -n '2,9p' "$0"; exit 0 ;;
    *) echo "Unknown option: $1" >&2; exit 2 ;;
  esac
  shift
done

if [ -n "$PROJECT" ]; then
  TARGETS+=("$PROJECT/.claude/skills")
else
  TARGETS+=("$HOME/.claude/skills")
fi
[ "$WANT_AGENTS" = 1 ] && TARGETS+=("$HOME/.agents/skills")

if [ ! -f "$SRC/SKILL.md" ]; then
  echo "Can't find $SRC/SKILL.md. Run this from a clone of the repo." >&2
  exit 1
fi

for dir in "${TARGETS[@]}"; do
  dest="$dir/deslop"
  if [ "$UNINSTALL" = 1 ]; then
    if [ -e "$dest" ] || [ -L "$dest" ]; then rm -rf "$dest"; echo "removed $dest"; fi
    continue
  fi
  mkdir -p "$dir"
  if [ -e "$dest" ] || [ -L "$dest" ]; then
    rm -rf "$dest"
  fi
  if [ "$MODE" = link ]; then
    ln -s "$SRC" "$dest"
    echo "linked  $dest -> $SRC"
  else
    cp -R "$SRC" "$dest"
    echo "copied  $SRC -> $dest"
  fi
done

[ "$UNINSTALL" = 1 ] && exit 0
echo
echo "Done. Start a new Claude Code session; the skill loads when you build or review UI."
echo "Scan a project any time:  node ${TARGETS[0]}/deslop/scripts/slop-scan.mjs ./src"
