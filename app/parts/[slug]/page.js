import Link from "next/link";
import { notFound } from "next/navigation";
import parts from "@/data/parts.json";
import categories from "@/data/categories.json";
import { site, tel } from "@/data/site";
import { money } from "@/components/Cards";
import EnquiryForm from "@/components/EnquiryForm";
import Gallery from "@/components/Gallery";
import ContactActions from "@/components/ContactActions";

export function generateStaticParams() {
  return parts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = parts.find((x) => x.slug === params.slug);
  return { title: p ? p.title : "Part", description: p?.description };
}

export default function PartDetail({ params }) {
  const p = parts.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.slug === p.category);
  const rows = [
    ["Make", p.make], ["Model", p.model], ["Years", p.years],
    ["Category", cat?.name || p.category], ["Condition", p.condition],
    ["Availability", p.inStock ? "In stock" : "Enquire"],
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="crumbs"><Link href="/">Home</Link> / <Link href="/parts">Parts</Link> / {p.title}</div>
        <div className="detail">
          <div>
            <Gallery title={p.title} images={p.images} kind="part" icon={cat?.icon || "⚙️"} />
            <h1 style={{ fontSize: "2rem", marginTop: 22 }}>{p.title}</h1>
            <div className="price" style={{ fontSize: "1.8rem", margin: "8px 0" }}>{money(p.price)}</div>
            <p>{p.description}</p>
            <table className="spec"><tbody>
              {rows.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}
            </tbody></table>
          </div>
          <aside className="panel">
            <h3 style={{ marginBottom: 12 }}>Check availability</h3>
            <ContactActions subject={p.title} />
            <EnquiryForm subject={p.title} compact />
          </aside>
        </div>
      </div>
    </section>
  );
}
