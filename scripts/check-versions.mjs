import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url)));
const srv = JSON.parse(readFileSync(new URL("../server.json", import.meta.url)));
const bad = [];
if (srv.version !== pkg.version) bad.push(`server.json version ${srv.version} != package.json ${pkg.version}`);
for (const p of srv.packages ?? []) {
  if (p.version !== pkg.version) bad.push(`server.json packages[${p.identifier}].version ${p.version} != ${pkg.version}`);
}
if (bad.length) {
  console.error("version drift:\n  " + bad.join("\n  "));
  console.error("\nThe MCP registry advertises server.json, not package.json. Bump both.");
  process.exit(1);
}
console.log(`versions agree at ${pkg.version}`);
