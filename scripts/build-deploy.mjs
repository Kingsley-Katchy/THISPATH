// Assembles .next/standalone into something that can be uploaded and run as-is.
//
// `output: "standalone"` deliberately leaves out the static assets, on the
// assumption you serve them from a CDN. On cPanel there is no CDN in front of
// the app, so without this step every page loads with no CSS or JS.
import { cp, access, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");

if (!existsSync(standalone)) {
  console.error(
    "No .next/standalone found. Run `npm run build` first (with output: 'standalone' set)."
  );
  process.exit(1);
}

// Hashed chunks, CSS, and the self-hosted font files.
await cp(
  path.join(root, ".next", "static"),
  path.join(standalone, ".next", "static"),
  { recursive: true }
);
console.log("copied .next/static");

// Only present once you add favicons, images, robots.txt and so on.
if (existsSync(path.join(root, "public"))) {
  await cp(path.join(root, "public"), path.join(standalone, "public"), {
    recursive: true,
  });
  console.log("copied public/");
} else {
  console.log("no public/ directory — skipped");
}

// Passenger looks for its startup file at the application root and does not
// read package.json scripts. Next's own server.js is already there; this only
// asserts it, so a failed build surfaces here rather than as a 503 in cPanel.
await access(path.join(standalone, "server.js"));

// The copied package.json still lists every dev dependency and points main at
// a file that does not exist. cPanel offers a "Run NPM Install" button and some
// versions run it automatically on create — against that manifest it would
// install TypeScript, Tailwind and the rest, roughly 30k files, which is enough
// to exceed the inode quota on a shared plan. An empty dependency set makes
// that button a harmless no-op.
await writeFile(
  path.join(standalone, "package.json"),
  JSON.stringify(
    {
      name: "thispath",
      version: "1.0.0",
      private: true,
      main: "server.js",
      scripts: { start: "node server.js" },
      dependencies: {},
      engines: { node: ">=20.9.0" },
    },
    null,
    2
  ) + "\n",
  "utf8"
);
console.log("wrote runtime package.json (no install required)");

// Passenger provides PORT. Next's standalone server defaults HOSTNAME to
// localhost, which is what we want behind Passenger's proxy.
await writeFile(
  path.join(standalone, "DEPLOY-README.txt"),
  [
    "Upload the entire contents of this folder to your cPanel application root.",
    "",
    "cPanel > Setup Node.js App:",
    "  Application startup file : server.js",
    "  Application mode         : production",
    "",
    "Do NOT run npm install on the server — dependencies are already bundled",
    "in node_modules here. Running it will pull dev dependencies and may",
    "exceed the inode quota.",
    "",
    "NEXT_PUBLIC_* values were compiled into the client bundle at build time.",
    "Changing them in cPanel has no effect; rebuild and re-upload instead.",
    "",
  ].join("\n"),
  "utf8"
);

console.log("\nDeploy bundle ready: .next/standalone");
