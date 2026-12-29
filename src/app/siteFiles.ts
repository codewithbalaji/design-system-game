/** Builds the files that hold the public address. Used by siteFiles.test.ts, not by the game. */

/** Pages worth finding. Later levels are locked for new visitors, and Settings and Finish are personal. */
const SITEMAP_PATHS = ["/", "/levels", "/level/1", "/handbook"];

export function robotsTxt(siteUrl: string | null): string {
  const lines = ["User-agent: *", "Allow: /"];
  if (siteUrl) lines.push("", `Sitemap: ${siteUrl}/sitemap.xml`);
  return `${lines.join("\n")}\n`;
}

/** Without an address the entries are paths only, and robots.txt does not mention the sitemap. */
export function sitemapXml(siteUrl: string | null): string {
  const urls = SITEMAP_PATHS.map(
    (path) => `  <url><loc>${siteUrl ?? ""}${path}</loc></url>`,
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

/** Points the link preview image in index.html at the public address. */
export function withImageUrl(html: string, siteUrl: string | null): string {
  return html.replace(
    /(<meta\s+(?:property="og:image"|name="twitter:image")\s+content=")[^"]*(")/g,
    `$1${siteUrl ?? ""}/og.png$2`,
  );
}
