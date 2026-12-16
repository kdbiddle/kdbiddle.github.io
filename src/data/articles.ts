export const articles = [
  {
    title: "Map filtering with deck.gl: 28.5× faster median repaints",
    description: "A look at the cost of filtering viewport GeoJSON, the move to deck.gl, and the visibility-repaint results from a local benchmark.",
    href: "/writing/map-rendering-performance/",
    publishedAt: new Date("2026-12-15T22:27:09Z"),
    loadBody: () => import("../components/articles/MapRenderingPerformance.astro"),
    topics: ["Map rendering", "GeoJSON", "deck.gl"],
  },
] as const;
