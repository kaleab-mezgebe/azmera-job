import { existsSync, statSync } from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SRC_DIR = path.join(ROOT_DIR, "src");
const CANDIDATE_EXTS = [".ts", ".tsx", ".mts", ".js", ".mjs"];

function resolveCandidateFile(basePath) {
  if (existsSync(basePath) && statSync(basePath).isFile()) {
    return basePath;
  }
  for (const ext of CANDIDATE_EXTS) {
    const withExt = `${basePath}${ext}`;
    if (existsSync(withExt) && statSync(withExt).isFile()) {
      return withExt;
    }
  }
  for (const ext of CANDIDATE_EXTS) {
    const indexFile = path.join(basePath, `index${ext}`);
    if (existsSync(indexFile) && statSync(indexFile).isFile()) {
      return indexFile;
    }
  }
  return null;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const resolved = resolveCandidateFile(path.join(SRC_DIR, specifier.slice(2)));
      if (resolved) {
        return { url: pathToFileURL(resolved).href, shortCircuit: true };
      }
    } else if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:")) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const resolved = resolveCandidateFile(path.resolve(parentDir, specifier));
      if (resolved) {
        return { url: pathToFileURL(resolved).href, shortCircuit: true };
      }
    }
    return nextResolve(specifier, context);
  },
});
