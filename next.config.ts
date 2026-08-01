import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Emits a self-contained server in .next/standalone with only the packages
  // actually reached at runtime. Shared cPanel plans cap inodes (file count),
  // and a full node_modules is ~30k files — enough to blow that quota on its
  // own. The standalone bundle is a few hundred.
  output: "standalone",

  // There is a stray package-lock.json in the user's home directory, so Next
  // infers the workspace root as C:\Users\HYBRID and nests the standalone
  // output under .next/standalone/Downloads/thiscorp-website/... — Passenger
  // then cannot find server.js and serves a 503. Pin the root to this folder.
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
