import rss from "@astrojs/rss";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import type { APIRoute } from "astro";
import { articles } from "../data/articles";

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    throw new Error("Configure Astro’s site URL to generate the RSS feed.");
  }

  const container = await AstroContainer.create();
  const items = await Promise.all(
    articles
      .toSorted((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
      .map(async ({ title, description, href, publishedAt, loadBody }) => {
        const { default: Body } = await loadBody();
        return {
          title,
          description,
          link: href,
          pubDate: publishedAt,
          content: await container.renderToString(Body, { props: { feed: true } }),
        };
      }),
  );

  const feedUrl = new URL("rss.xml", site);
  const latestPublication = items[0]?.pubDate;
  return rss({
    title: "Kevin Biddle — Writing",
    description: "Technical writing about engineering decisions, performance, and implementation.",
    site,
    items,
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    customData: [
      '<language>en-US</language>',
      `<atom:link href="${feedUrl.href}" rel="self" type="application/rss+xml" />`,
      latestPublication ? `<lastBuildDate>${latestPublication.toUTCString()}</lastBuildDate>` : "",
    ].join(""),
  });
};
