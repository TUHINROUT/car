import Link from "next/link";
import { notFound } from "next/navigation";
import vehicles from "@/data/vehicles.json";
import { site, tel } from "@/data/site";
import { money } from "@/components/Cards";
import EnquiryForm from "@/components/EnquiryForm";
import Gallery from "@/components/Gallery";
import ContactActions from "@/components/ContactActions";

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export function generateMetadata({ params }) {
  const v = vehicles.find((x) => x.slug === params.slug);
  return { title: v ? v.title : "Vehicle", description: v?.description };
}

export default function VehicleDetail({ params }) {
  const v = vehicles.find((x) => x.slug === params.slug);
  if (!v) notFound();
  const rows = [
    ["Year", v.year], ["Make", v.make], ["Model", v.model],
    ["Odometer", v.odometer ? v.odometer.toLocaleString("en-AU") + " km" : "-"],
    ["Transmission", v.transmission], ["Fuel", v.fuel], ["Body", v.body], ["Colour", v.colour], ["Status", v.status],
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="crumbs"><Link href="/">Home</Link> / <Link href="/vehicles">Vehicles</Link> / {v.title}</div>
        <div className="detail">
          <div>
            <Gallery title={v.title} images={v.images} kind="vehicle" color={v.colour} body={v.body} />
            <h1 style={{ fontSize: "2rem", marginTop: 22 }}>{v.title}</h1>
            <div className="price" style={{ fontSize: "1.8rem", margin: "8px 0" }}>{money(v.price)}</div>
            <p>{v.description}</p>
            <table className="spec"><tbody>
              {rows.map(([k, val]) => <tr key={k}><td>{k}</td><td>{val}</td></tr>)}
            </tbody></table>
          </div>
          <aside className="panel">
            <h3 style={{ marginBottom: 12 }}>Interested in this vehicle?</h3>
            <ContactActions subject={v.title} />
            <EnquiryForm subject={v.title} compact />
          </aside>
        </div>
      </div>
    </section>
  );
}
