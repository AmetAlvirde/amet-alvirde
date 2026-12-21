// @vitest-environment node
import { Window } from "happy-dom";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import BaseLayout from "./base-layout.astro";

const { document } = new Window();

const renderAddresses = async (url: string) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(BaseLayout, {
    request: new Request(url),
  });
  const host = document.createElement("div");
  host.innerHTML = html;
  const read = (selector: string, name: string) =>
    host.querySelector(selector)?.getAttribute(name);
  return {
    canonical: read('link[rel="canonical"]', "href"),
    ogUrl: read('meta[property="og:url"]', "content"),
    twitterUrl: read('meta[property="twitter:url"]', "content"),
  };
};

describe("base layout page address", () => {
  it.each([
    ["https://preview.example/", "https://www.ametalvirde.com/"],
    ["https://preview.example/writing", "https://www.ametalvirde.com/writing"],
    ["https://preview.example/writing/", "https://www.ametalvirde.com/writing"],
    [
      "https://preview.example/writing/?utm_source=x#top",
      "https://www.ametalvirde.com/writing",
    ],
  ])("names the production address of %s", async (url, expected) => {
    expect(await renderAddresses(url)).toEqual({
      canonical: expected,
      ogUrl: expected,
      twitterUrl: expected,
    });
  });
});
