import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import contrast from "contrast-astro";

export default defineConfig({
  site: process.env.SITE_URL || "http://localhost:4321",
  base: process.env.BASE_PATH || "/",
  srcDir: ".",
  integrations: [
    contrast({
      title: "Contrast",
      author: "The editors",
      description: "Writing on topics.",
      postBase: "/",
      navigation: [
        { title: "Archive", url: "/archive/" },
        { title: "About", url: "/about/" },
      ],
      external: [
        { title: "Toggle color scheme", action: "toggle" },
        { title: "Subscribe", url: "/rss.xml", icon: "rss" },
        { title: "Search posts", action: "search" },
      ],
    }),
    mdx(),
  ],
});
