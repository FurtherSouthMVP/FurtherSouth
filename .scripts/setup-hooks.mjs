import { execSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";

const { CI, CF_PAGES, WORKERS_CI, NODE_ENV } = process.env;
if (CI || CF_PAGES || WORKERS_CI || NODE_ENV === "production") process.exit(0);
if (!existsSync(".git")) process.exit(0);

try {
  const hooks = execSync("git rev-parse --git-path hooks").toString().trim();
  if (hooks === ".githooks") process.exit(0);

  // Setting core.hooksPath replaces the entire hooks directory.
  const files = existsSync(".git/hooks") ? readdirSync(".git/hooks") : [];
  const hasHooks = files.some((name) => !name.endsWith(".sample"));
  if (hooks !== ".git/hooks" || hasHooks) {
    throw new Error("Keeping existing Git hooks.");
  }

  execSync("git config --local core.hooksPath .githooks");
} catch (error) {
  console.warn(
    error.message,
    "Run npm run verify (npm run format and npm run check) before pushing.",
  );
}
