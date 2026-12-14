#!/usr/bin/env node
// deslop CLI: install the skill, or scan a project for AI-slop tells.
//
//   npx github:Masai2005/deslop                 install to ~/.claude/skills/deslop
//   npx github:Masai2005/deslop --agents        also ~/.agents/skills (Codex, Copilot CLI, Gemini CLI)
//   npx github:Masai2005/deslop --project .     install into ./.claude/skills (this project only)
//   npx github:Masai2005/deslop --uninstall     remove it (add --agents / --project to match)
//   npx github:Masai2005/deslop scan ./src      run the slop scanner (--md, --json, --strict)

import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "skills", "deslop");
const SCANNER = join(SRC, "scripts", "slop-scan.mjs");

const HELP = `deslop: remove AI slop from web and mobile UI

Usage:
  npx github:Masai2005/deslop [install] [--agents] [--project DIR]
  npx github:Masai2005/deslop --uninstall [--agents] [--project DIR]
  npx github:Masai2005/deslop scan [paths...] [--md] [--json] [--strict]

Options:
  --agents         also install to ~/.agents/skills (Codex, Copilot CLI, Gemini CLI)
  --project DIR    install into DIR/.claude/skills instead of your home folder
  --uninstall      remove the skill
  -h, --help       show this help`;

const argv = process.argv.slice(2);

if (argv.includes("-h") || argv.includes("--help")) {
  console.log(HELP);
  process.exit(0);
}

if (argv[0] === "scan") {
  // The scanner reads process.argv itself; hand it only the scan arguments.
  process.argv = [process.argv[0], SCANNER, ...argv.slice(1)];
  await import(pathToFileURL(SCANNER).href);
} else {
  install(argv[0] === "install" ? argv.slice(1) : argv);
}

function install(args) {
  let agents = false;
  let uninstall = false;
  let project = "";
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--agents") agents = true;
    else if (a === "--uninstall") uninstall = true;
    else if (a === "--project") {
      project = args[++i];
      if (!project) fail("--project needs a directory");
    } else fail(`Unknown option: ${a}\n\n${HELP}`);
  }

  if (!existsSync(join(SRC, "SKILL.md"))) fail(`Can't find the skill at ${SRC}`);

  const targets = [project ? join(resolve(project), ".claude", "skills") : join(homedir(), ".claude", "skills")];
  if (agents) targets.push(join(homedir(), ".agents", "skills"));

  for (const dir of targets) {
    const dest = join(dir, "deslop");
    if (uninstall) {
      if (existsSync(dest)) {
        rmSync(dest, { recursive: true, force: true });
        console.log(`removed ${dest}`);
      } else {
        console.log(`not installed at ${dest}`);
      }
      continue;
    }
    mkdirSync(dir, { recursive: true });
    // Replace any previous copy or symlink so updates don't leave stale files behind.
    rmSync(dest, { recursive: true, force: true });
    cpSync(SRC, dest, { recursive: true });
    console.log(`installed ${dest}`);
  }

  if (!uninstall) {
    console.log("\nStart a new Claude Code session; the skill loads when you build or review UI.");
    console.log("Scan a project any time:  npx github:Masai2005/deslop scan ./src");
  }
}

function fail(msg) {
  console.error(msg);
  process.exit(2);
}
