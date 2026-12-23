import { register } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = path.resolve(import.meta.dirname, "..");

const hooksSource = `
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = ${JSON.stringify(rootDir)};

export async function resolve(specifier, context, nextResolve) {
  if (specifier === "next/server") {
    return {
      shortCircuit: true,
      url: "data:text/javascript," + encodeURIComponent(
        "export const afterCallbacks = []; export function after(fn) { afterCallbacks.push(fn); }"
      ),
    };
  }
  if (specifier.startsWith("@/")) {
    const base = path.join(rootDir, "src", specifier.slice(2));
    const candidates = [base + ".ts", base + ".tsx", path.join(base, "index.ts")];
    for (const candidate of candidates) {
      if (fs.existsSync(candidate)) {
        return { shortCircuit: true, url: pathToFileURL(candidate).href };
      }
    }
  }
  return nextResolve(specifier, context);
}
`;

register("data:text/javascript," + encodeURIComponent(hooksSource), pathToFileURL(import.meta.filename));
