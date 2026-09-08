import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = resolve(root, "src");
const output = resolve(root, "dist");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });

const config = {
  sanityProjectId: process.env.SANITY_PROJECT_ID || "98g4lhli",
  sanityDataset: process.env.SANITY_DATASET || "production",
  sanityApiVersion: process.env.SANITY_API_VERSION || "2026-09-01"
};

await writeFile(resolve(output, "runtime-config.js"), `window.__MITWA_CONFIG__ = ${JSON.stringify(config)};\n`);

const html = await readFile(resolve(output, "index.html"), "utf8");
if (!html.includes("MITWA") || !html.includes("runtime-config.js")) {
  throw new Error("Build validation failed: expected MITWA entrypoint and runtime configuration.");
}

console.log(`Built MITWA Phase 1 prototype to ${output}`);
