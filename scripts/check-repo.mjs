import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const ignore = new Set([
  "node_modules",
  ".git",
  "dist",
  "coverage",
  ".mcp.json",
  "mcp_config.json",
  "config.toml",
  "settings.local.json",
]);
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (
      ignore.has(entry.name) ||
      entry.name === ".env" ||
      (entry.name.startsWith(".env.") && entry.name !== ".env.example")
    )
      return [];
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
const files = walk(root);
for (const file of files) {
  const relative = path.relative(root, file).replaceAll("\\", "/");
  assert(
    !/(^|\/)\.env(\.|$)/.test(relative) || relative === ".env.example",
    `Unexpected local env in validation scope: ${relative}`,
  );
  const body = readFileSync(file, "utf8");
  if (relative.endsWith(".json") || relative.endsWith(".json.example"))
    JSON.parse(body);
  assert(
    !/\b(?:sk-proj-|ghp_)[A-Za-z0-9_-]{20,}/.test(body),
    `Possible credential in ${relative}`,
  );
}
assert.equal(readFileSync("CLAUDE.md", "utf8").trim(), "@AGENTS.md");
const skill = readFileSync(
  ".agents/skills/resolveops-integration/SKILL.md",
  "utf8",
);
assert(
  /^---\r?\n\s*name: resolveops-integration\r?\ndescription: .+\r?\n---/.test(
    skill,
  ),
  "Invalid skill metadata",
);
assert(
  readFileSync(
    ".claude/skills/resolveops-integration/SKILL.md",
    "utf8",
  ).includes(".agents/skills/resolveops-integration/SKILL.md"),
  "Missing canonical skill bridge",
);
const ignored = execFileSync("git", ["check-ignore", "--stdin"], {
  input:
    ".env\napps/review-desk/.env.local\n.mcp.json\n.agents/mcp_config.json\n.codex/config.toml\n",
  encoding: "utf8",
})
  .trim()
  .split(/\r?\n/);
assert.equal(ignored.length, 5, "Secret/config paths must be ignored");
console.log(
  `Repository structure, JSON, instruction bridge and basic credential-pattern checks passed (${files.length} source files). This is not a complete secret/security scan.`,
);
