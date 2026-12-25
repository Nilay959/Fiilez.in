import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientRoot = path.resolve(__dirname, "..");
const distDir = path.join(clientRoot, "dist");
const ssrOutDir = path.join(clientRoot, ".prerender-ssr");

const ADSENSE_SCRIPT =
  '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8592649978959633" crossorigin="anonymous"></script>';

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildPageHtml(templateHtml, rendered) {
  let out = templateHtml;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(rendered.title)}</title>`);

  out = out.replace(
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(rendered.canonical)}" />`
  );

  out = out.replace(
    /<meta\s+name=["']description["'][^>]*>/i,
    `<meta name="description" content="${escapeHtmlAttr(rendered.description)}" />`
  );

  out = out.replace(
    /<meta\s+property=["']og:title["'][^>]*>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(rendered.title)}" />`
  );

  out = out.replace(
    /<meta\s+property=["']og:description["'][^>]*>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(rendered.description)}" />`
  );

  const extraHeadParts = [
    `<meta name="robots" content="index, follow" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(rendered.canonical)}" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(rendered.ogType)}" />`,
  ];

  if (rendered.jsonLd) {
    extraHeadParts.push(
      `<script id="fs-structured-data" type="application/ld+json">${JSON.stringify(rendered.jsonLd)}</script>`
    );
  }

  if (rendered.includeAdSenseInStaticHtml) {
    extraHeadParts.push(ADSENSE_SCRIPT);
  }

  out = out.replace("</head>", `    ${extraHeadParts.join("\n    ")}\n  </head>`);
  out = out.replace('<div id="root"></div>', `<div id="root">${rendered.html}</div>`);

  return out;
}

async function run() {
  const baseTemplatePath = path.join(distDir, "index.html");
  const templateHtml = fs.readFileSync(baseTemplatePath, "utf8");

  await build({
    root: clientRoot,
    logLevel: "silent",
    build: {
      ssr: path.join(clientRoot, "src/entry-prerender.tsx"),
      outDir: ssrOutDir,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          entryFileNames: "entry-prerender.mjs",
        },
      },
    },
  });

  const ssrEntryUrl = pathToFileURL(path.join(ssrOutDir, "entry-prerender.mjs")).href;
  const { getPrerenderRoutes, renderPublicRoute } = await import(ssrEntryUrl);

  const routes = getPrerenderRoutes();
  for (const route of routes) {
    const rendered = renderPublicRoute(route);
    const html = buildPageHtml(templateHtml, rendered);
    if (route === "/") {
      fs.writeFileSync(baseTemplatePath, html, "utf8");
    } else {
      const cleanRel = route.replace(/^\//, "");
      const dirIndexFile = path.join(distDir, cleanRel, "index.html");
      const flatHtmlFile = path.join(distDir, `${cleanRel}.html`);
      fs.mkdirSync(path.dirname(dirIndexFile), { recursive: true });
      fs.writeFileSync(dirIndexFile, html, "utf8");
      fs.writeFileSync(flatHtmlFile, html, "utf8");
    }
  }

  fs.rmSync(ssrOutDir, { recursive: true, force: true });
  console.log(`Prerendered ${routes.length} public routes into ${distDir}`);
}

run().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
