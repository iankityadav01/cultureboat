import type { MetadataRoute } from "next";
import { STUDIO_NAME, STUDIO_THEME_COLOR } from "@/lib/constants";
import { siteContent } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${STUDIO_NAME} — The Story Issue`,
    short_name: STUDIO_NAME,
    description: siteContent.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F2",
    theme_color: STUDIO_THEME_COLOR,
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
