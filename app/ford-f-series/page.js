import parts from "@/data/parts.json";
import vehicles from "@/data/vehicles.json";
import { site, tel } from "@/data/site";
import { PartCard, VehicleCard } from "@/components/Cards";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata = {
  title: "Ford F-Series & F-Truck Parts",
  description: "Specialist Ford F-Series (F100, F150, F250, F350) wrecking and used parts in Queensland.",
};

export default function FordFSeries() {
  const fParts = parts.filter((p) => p.category === "ford-f-series" || /^F\d/.test(p.model));
  const fVehicles = vehicles.filter((v) => /^F\d/.test(v.model));
  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow" style={{ color: "#ff8a84" }}>Specialists</span>
          <h1>Ford F-Series parts</h1>
          <p>F100, F150, F250 and F350 — engines, transmissions, panels, interior and more. Call for anything not listed.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {fVehicles.length > 0 && (
            <>
              <h2 style={{ marginBottom: 20 }}>F-Series vehicles</h2>
              <div className="grid" style={{ marginBottom: 48 }}>
                {fVehicles.map((v) => <VehicleCard key={v.slug} v={v} />)}
              </div>
            </>
          )}
          <h2 style={{ marginBottom: 20 }}>F-Series parts</h2>
          <div className="grid">
            {fParts.map((p) => <PartCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff" }}>
        <div className="container two-col">
          <div className="prose">
            <h2 style={{ marginBottom: 14 }}>Looking for an F-Truck part?</h2>
            <p>Tell us your model, year and the part you need. We'll check the yard and get back to you quickly.</p>
            <a className="btn btn-red" href={tel(site.phoneMobile)}>📞 {site.phoneMobile}</a>
          </div>
          <EnquiryForm subject="Ford F-Series part" />
        </div>
      </section>
    </>
  );
}
