// Picks the right build flavour automatically.
//
//   * On a machine that runs an IPFS node (the `ipfs` binary is installed, or IPFS_PATH
//     / ~/.ipfs exists)            -> censorship-resistant build  (vite --mode ipfs)
//   * Anywhere else (VPS, laptop)  -> normal web build
//
// Force one explicitly with:  TARGET=ipfs npm run build:auto   |   TARGET=web npm run build:auto
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

function hasIpfsNode() {
  if (process.env.IPFS_PATH) return true;
  if (existsSync(join(homedir(), ".ipfs"))) return true;
  const probe = spawnSync("ipfs", ["--version"], { stdio: "ignore" });
  return probe.status === 0;
}

const forced = (process.env.TARGET || "").toLowerCase();
const target = forced === "ipfs" || forced === "web" ? forced : hasIpfsNode() ? "ipfs" : "web";
console.log(`[build-auto] target: ${target}${forced ? " (forced)" : " (auto-detected)"}`);

const args = ["vite", "build", ...(target === "ipfs" ? ["--mode", "ipfs"] : [])];
const res = spawnSync("npx", args, { stdio: "inherit", shell: process.platform === "win32" });
process.exit(res.status ?? 1);
