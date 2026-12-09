// Post-build step: rewrites root-absolute URLs in ./out to relative ones so the exported
// site works when index.html is opened straight from disk (file://), from a sub-folder,
// or from the root of GoDaddy's public_html.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out", import.meta.url));
// 404.html is served by Apache for arbitrary nested URLs, so it must keep absolute paths.
const KEEP_ABSOLUTE = new Set(["404.html", join("404", "index.html"), join("_not-found", "index.html")]);

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

const prefixFor = (file) => {
  const depth = relative(OUT, file).split(sep).length - 1;
  return depth === 0 ? "./" : "../".repeat(depth);
};

const toRelative = (prefix, url) => {
  if (url === "/") return `${prefix}index.html`;
  const path = url.slice(1);
  return path.endsWith("/") ? `${prefix}${path}index.html` : `${prefix}${path}`;
};

let htmlCount = 0;
let cssCount = 0;

for (const file of walk(OUT)) {
  const rel = relative(OUT, file);
  if (file.endsWith(".html") && !KEEP_ABSOLUTE.has(rel)) {
    const prefix = prefixFor(file);
    const html = readFileSync(file, "utf8")
      .replace(/\b(href|src)="(\/(?!\/)[^"]*)"/g, (_, attr, url) => `${attr}="${toRelative(prefix, url)}"`)
      // Chunk URLs inside the inline flight payload must match the (now relative) script URLs.
      .replace(/(\\?")\/_next\//g, (_, quote) => `${quote}${prefix}_next/`)
      // The Turbopack runtime resolves chunks against this base and matches <script src> by it.
      .replace("<head>", `<head><script>self.TURBOPACK_CHUNK_BASE_PATH="${prefix}_next/"</script>`);
    writeFileSync(file, html);
    htmlCount++;
  } else if (file.endsWith(".css")) {
    const prefix = prefixFor(file);
    const css = readFileSync(file, "utf8").replace(
      /url\((["']?)\/(?!\/)([^)"']+)\1\)/g,
      (_, q, path) => `url(${q}${prefix}${path}${q})`,
    );
    writeFileSync(file, css);
    cssCount++;
  }
}

console.log(`Made ${htmlCount} HTML and ${cssCount} CSS files relative.`);
