import { describe, expect, it } from "vitest";
import indexHtml from "../../index.html?raw";
import { GAME_PITCH, GAME_TITLE, SITE_URL } from "./config";
import { robotsTxt, sitemapXml, withImageUrl } from "./siteFiles";

const EXAMPLE = "https://play.example.com";

// After changing SITE_URL in config.ts, rewrite the files with:
// pnpm exec vitest run src/app/siteFiles.test.ts -u
describe("files with the public address match SITE_URL", () => {
  it("robots.txt", async () => {
    await expect(robotsTxt(SITE_URL)).toMatchFileSnapshot(
      "../../public/robots.txt",
    );
  });

  it("sitemap.xml", async () => {
    await expect(sitemapXml(SITE_URL)).toMatchFileSnapshot(
      "../../public/sitemap.xml",
    );
  });

  it("index.html", async () => {
    await expect(withImageUrl(indexHtml, SITE_URL)).toMatchFileSnapshot(
      "../../index.html",
    );
  });

  it("has a full address without a slash at the end, or none", () => {
    if (SITE_URL !== null) expect(SITE_URL).toBe(new URL(SITE_URL).origin);
  });
});

it("uses full addresses once one is chosen", () => {
  expect(robotsTxt(EXAMPLE)).toContain(`Sitemap: ${EXAMPLE}/sitemap.xml`);
  expect(sitemapXml(EXAMPLE)).toContain(`<loc>${EXAMPLE}/handbook</loc>`);
  const html = withImageUrl(indexHtml, EXAMPLE);
  expect(html.split(`content="${EXAMPLE}/og.png"`)).toHaveLength(3);
});

it("index.html holds good metadata before any script runs", () => {
  const page = new DOMParser().parseFromString(indexHtml, "text/html");
  const meta = (selector: string) =>
    page.querySelector(`meta[${selector}]`)?.getAttribute("content");
  expect(page.title).toBe(GAME_TITLE);
  expect(meta('name="description"')).toBe(GAME_PITCH);
  expect(meta('property="og:title"')).toBe(GAME_TITLE);
  expect(meta('property="og:description"')).toBe(GAME_PITCH);
  expect(meta('property="og:image:alt"')).toBeTruthy();
  expect(meta('name="twitter:card"')).toBe("summary_large_image");
  // The Content Security Policy blocks inline scripts.
  for (const script of page.querySelectorAll("script")) {
    expect(script.getAttribute("src")).toBeTruthy();
  }
});
