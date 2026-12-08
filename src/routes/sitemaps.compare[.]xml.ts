import { createFileRoute } from "@tanstack/react-router";
import { compareSitemapResponse } from "../server/compareSitemap";

/**
 * `/sitemaps/compare.xml`: every comparison page that is promoted on the day it
 * is requested. Built on request; see `server/compareSitemap.ts`.
 */
export const Route = createFileRoute("/sitemaps/compare.xml")({
  server: {
    handlers: {
      GET: () => compareSitemapResponse(),
    },
  },
});
