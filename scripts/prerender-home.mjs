import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const isVercel = Boolean(process.env.VERCEL);
const serverEntry = isVercel
  ? ".vercel/output/functions/__server.func/index.mjs"
  : ".netlify/functions-internal/server/server.mjs";
const serverModule = await import(pathToFileURL(resolve(serverEntry)).href);
const handler = serverModule.default;
const render = typeof handler === "function" ? handler : handler?.fetch?.bind(handler);

if (!render) {
  throw new Error(`No fetch handler found in ${serverEntry}`);
}

const response = await render(new Request("http://localhost/"));
if (!response.ok) {
  throw new Error(`Failed to prerender homepage: ${response.status} ${response.statusText}`);
}

const contentType = response.headers.get("content-type") ?? "";
if (!contentType.includes("text/html")) {
  throw new Error(`Expected HTML while prerendering homepage, got "${contentType}"`);
}

const html = await response.text();
const outputPaths = [resolve("dist/index.html")];
if (isVercel) {
  outputPaths.push(resolve(".vercel/output/static/index.html"));
}

for (const outputPath of outputPaths) {
  await mkdir(resolve(outputPath, ".."), { recursive: true });
  await writeFile(outputPath, html);
}

console.log(`Prerendered homepage to ${outputPaths.join(" and ")}`);
