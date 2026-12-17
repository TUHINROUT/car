import Link from "next/link";
import { site, tel } from "@/data/site";
import categories from "@/data/categories.json";
import { VehicleArt, PartArt } from "./Art";

const iconFor = (slug) => categories.find((c) => c.slug === slug)?.icon || "⚙️";

const money = (n) => (n ? "$" + n.toLocaleString("en-AU") : "Call for price");

export function VehicleCard({ v }) {
  return (
    <article className="card">
      <Link href={`/vehicles/${v.slug}`} className="card-img">
        {v.images?.[0] ? <img src={v.images[0]} alt={v.title} /> : <VehicleArt view="Side" color={v.colour} body={v.body} label={v.title} />}
        <span className={"badge" + (v.status === "Sold" ? " sold" : "")}>{v.status}</span>
      </Link>
      <div className="card-body">
        <h3>{v.title}</h3>
        <div className="meta">
          <span>{v.odometer?.toLocaleString("en-AU")} km</span>
          <span>{v.transmission}</span>
          <span>{v.fuel}</span>
        </div>
        <div className="price">{money(v.price)}</div>
      </div>
      <div className="card-actions">
        <Link className="btn btn-dark" href={`/vehicles/${v.slug}`}>View</Link>
        <a className="btn btn-red" href={tel(site.phoneMobile)}>Call</a>
      </div>
    </article>
  );
}

export function PartCard({ p }) {
  return (
    <article className="card">
      <Link href={`/parts/${p.slug}`} className="card-img">
        {p.images?.[0] ? <img src={p.images[0]} alt={p.title} /> : <PartArt view="Front" icon={iconFor(p.category)} label={p.title} />}
        <span className={"badge" + (p.inStock ? "" : " sold")}>{p.inStock ? "In stock" : "Enquire"}</span>
      </Link>
      <div className="card-body">
        <h3>{p.title}</h3>
        <div className="meta">
          <span>{p.make} {p.model}</span>
          <span>{p.years}</span>
          <span>{p.condition}</span>
        </div>
        <div className="price">{money(p.price)}</div>
      </div>
      <div className="card-actions">
        <Link className="btn btn-dark" href={`/parts/${p.slug}`}>View</Link>
        <a className="btn btn-red" href={tel(site.phoneMobile)}>Call</a>
      </div>
    </article>
  );
}

export { money };
