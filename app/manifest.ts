import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HamsterGirl | Faina Valentine",
    short_name: "HamsterGirl",
    description:
      "The official HamsterGirl world by Faina Valentine — cute gaming moments, cozy outfits, cats, snacks, videos, links, and collaborations.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff7df",
    theme_color: "#ff8fc6",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
