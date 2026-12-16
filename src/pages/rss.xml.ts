import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { articles } from "../data/articles";

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Configure Astro’s site URL to generate the RSS feed.");
  }

  return rss({
    title: "Kevin Biddle — Writing",
    description: "Technical writing about engineering decisions, performance, and implementation.",
    site,
    items: articles.map(({ title, description, href }) => ({
      title,
      description,
      link: href,
    })),
  });
};
