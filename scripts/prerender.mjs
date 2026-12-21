import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const server = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  const { caseStudies } = await server.ssrLoadModule("/src/data/caseStudies.ts");
  const htmlPath = new URL("../dist/index.html", import.meta.url);
  const template = await readFile(htmlPath, "utf8");

  const renderPage = (location) => {
    const markup = renderToString(createElement(App, { location }));
    const rendered = template.replace(
      '<div id="root"></div>',
      `<div id="root">${markup}</div>`,
    );

    if (rendered === template) {
      throw new Error("Could not find the expected empty root element in dist/index.html");
    }

    return rendered;
  };

  const replaceMeta = (html, attribute, key, content) => {
    const escaped = content.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    const pattern = new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`);
    if (!pattern.test(html)) {
      throw new Error(`Could not find ${attribute}="${key}" in dist/index.html`);
    }
    return html.replace(pattern, `<meta ${attribute}="${key}" content="${escaped}" />`);
  };

  for (const study of Object.values(caseStudies)) {
    const route = `/work/${study.slug}`;
    const title = `${study.title} Case Study | Mehmood Ejaz`;
    const description = `${study.description} Core MVP phases 0–4 are complete; QA and release preparation are pending.`;
    let page = renderPage(route);
    page = page.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
    page = page.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="https://www.mehmood.codes${route}" />`,
    );
    page = replaceMeta(page, "name", "description", description);
    page = replaceMeta(page, "property", "og:title", title);
    page = replaceMeta(page, "property", "og:description", description);
    page = replaceMeta(page, "property", "og:url", `https://www.mehmood.codes${route}`);
    page = replaceMeta(page, "name", "twitter:title", title);
    page = replaceMeta(page, "name", "twitter:description", description);

    const outputDirectory = new URL(`../dist/work/${study.slug}/`, import.meta.url);
    await mkdir(outputDirectory, { recursive: true });
    await writeFile(new URL("index.html", outputDirectory), page);
  }

  await writeFile(htmlPath, renderPage("/"));
} finally {
  await server.close();
}
