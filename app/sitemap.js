import { site } from "@/data/site";
import vehicles from "@/data/vehicles.json";
import parts from "@/data/parts.json";

export default function sitemap() {
  const base = site.url;
  const pages = ["", "/vehicles", "/parts", "/ford-f-series", "/about", "/contact"].map((p) => ({ url: base + p }));
  return [
    ...pages,
    ...vehicles.map((v) => ({ url: `${base}/vehicles/${v.slug}` })),
    ...parts.map((p) => ({ url: `${base}/parts/${p.slug}` })),
  ];
}
