#!/usr/bin/env node
/**
 * One-command deploy from your computer to the self-hosted server.
 *
 *   npm run deploy            -> checks, push current branch, rebuild + reload on server
 *   npm run deploy -- --quick -> skip local lint/typecheck
 *
 * Config (env vars, or a gitignored .deploy.env file in the repo root):
 *   DEPLOY_HOST   ssh target, e.g. "pi@192.168.1.50" or an ~/.ssh/config alias
 *   DEPLOY_PATH   repo path on the server, e.g. "/srv/cheesidibbl.com"
 *   DEPLOY_BRANCH branch to deploy (default "master")
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

if (existsSync(".deploy.env")) {
  for (const line of readFileSync(".deploy.env", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const { DEPLOY_HOST, DEPLOY_PATH, DEPLOY_BRANCH = "master" } = process.env;
const quick = process.argv.includes("--quick");

function run(cmd, args, opts = {}) {
  console.log(`\n$ ${cmd} ${args.join(" ")}`);
  const r = spawnSync(cmd, args, { stdio: "inherit", shell: process.platform === "win32", ...opts });
  if (r.status !== 0) {
    console.error(`\nDeploy aborted: "${cmd} ${args.join(" ")}" failed.`);
    process.exit(r.status ?? 1);
  }
}

if (!DEPLOY_HOST || !DEPLOY_PATH) {
  console.error("Set DEPLOY_HOST and DEPLOY_PATH (env vars or .deploy.env). See docs/DEPLOYMENT.md.");
  process.exit(1);
}
if (!/^[\w@.\-]+$/.test(DEPLOY_HOST) || !/^[\w/.\-~]+$/.test(DEPLOY_PATH) || !/^[\w/.\-]+$/.test(DEPLOY_BRANCH)) {
  console.error("DEPLOY_HOST / DEPLOY_PATH / DEPLOY_BRANCH contain unsupported characters.");
  process.exit(1);
}

const dirty = spawnSync("git", ["status", "--porcelain"], { encoding: "utf8" }).stdout.trim();
if (dirty) {
  console.error("Uncommitted changes (the server pulls from git, so commit first):\n" + dirty);
  process.exit(1);
}

if (!quick) {
  run("npx", ["tsc", "--noEmit"]);
  run("npm", ["run", "lint"]);
}

run("git", ["push", "origin", `HEAD:${DEPLOY_BRANCH}`]);
run("ssh", [DEPLOY_HOST, `cd ${DEPLOY_PATH} && bash scripts/server-update.sh ${DEPLOY_BRANCH}`]);

console.log("\nDeployed.");
