// Reassembles large source files that are stored as gzip+base64 chunks in scripts/payload/.
// Runs before `next build` (prebuild) and is a no-op when the payload directory or chunks are missing.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const root = process.cwd();
const payloadDir = path.join(root, "scripts", "payload");
const targets = [
  { prefix: "content", file: "src/lib/content.ts" },
  { prefix: "route", file: "src/app/api/admin/state/route.ts" },
  { prefix: "adminapp", file: "src/app/admin/AdminApp.tsx" },
];

if (!fs.existsSync(payloadDir)) {
  console.log("[assemble] no payload directory, skipping");
  process.exit(0);
}

const entries = fs.readdirSync(payloadDir);

for (const { prefix, file } of targets) {
  const chunks = entries
    .filter((name) => name === prefix || name.startsWith(prefix + "-"))
    .sort();
  if (chunks.length === 0) continue;

  const b64 = chunks
    .map((name) => fs.readFileSync(path.join(payloadDir, name), "utf8"))
    .join("")
    .replace(/\s+/g, "");
  const gz = Buffer.from(b64, "base64");
  const out = zlib.gunzipSync(gz);
  const dest = path.join(root, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, out);
  console.log(`[assemble] ${file} <- ${chunks.length} chunk(s), ${out.length} bytes`);
}
