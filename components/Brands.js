import Link from "next/link";
import fs from "node:fs";
import path from "node:path";

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// If you drop an official logo into public/brands/<slug>.svg (or .png / .webp) it is shown automatically.
// Otherwise a clean monogram tile is used.
function logoFor(slug) {
  for (const ext of ["svg", "png", "webp", "jpg"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "brands", `${slug}.${ext}`))) return `/brands/${slug}.${ext}`;
  }
  return null;
}

export function BrandTile({ name }) {
  const slug = slugify(name);
  const logo = logoFor(slug);
  const mono = name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();
  return (
    <Link className="brand" href={`/parts?make=${encodeURIComponent(name)}`}>
      <span className="brand-mark">{logo ? <img src={logo} alt={`${name} logo`} /> : mono}</span>
      <span className="brand-name">{name}</span>
    </Link>
  );
}
