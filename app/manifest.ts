import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Alta Vida",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0C0C0E",
    theme_color: "#E11414",
    icons: [
      { src: "/icon.jpg", sizes: "150x150", type: "image/jpeg" },
    ],
  };
}
