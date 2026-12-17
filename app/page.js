import Link from "next/link";
import { site, tel, waLink } from "@/data/site";
import { SocialRow } from "@/components/ContactActions";
import brands from "@/data/brands.json";
import categories from "@/data/categories.json";
import vehicles from "@/data/vehicles.json";
import parts from "@/data/parts.json";
import { VehicleCard, PartCard } from "@/components/Cards";
import { BrandTile } from "@/components/Brands";
import HeroSlider from "@/components/HeroSlider";
import fs from "node:fs";
import path from "node:path";

// Real hero photos: drop hero-1.jpg, hero-2.jpg ... into public/images/hero/
function heroPhotos() {
  const out = [];
  for (let i = 1; i <= 4; i++) {
    for (const ext of ["jpg", "jpeg", "png", "webp"]) {
      if (fs.existsSync(path.join(process.cwd(), "public", "images", "hero", `hero-${i}.${ext}`))) {
        out.push(`/images/hero/hero-${i}.${ext}`);
        break;
      }
    }
  }
  return out;
}

const vehicleTypes = [
  { name: "4x4 & 4WD", body: "4WD", icon: "🏔️" },
  { name: "Utes", body: "Ute", icon: "🛻" },
  { name: "Sedans", body: "Sedan", icon: "🚘" },
  { name: "Hatchbacks", body: "Hatchback", icon: "🚗" },
];

const faqs = [
  ["How do I find a part?", "Use the search above, browse by category or make, or just call us. Tell us the make, model, year and the part you need and we'll check the yard."],
  ["Are the listings on the website everything you have?", "No. We hold far more in the yard than is listed online, so if you can't see what you need, call or send an enquiry."],
  ["Do you stock Ford F-Series parts?", "Yes, Ford F-Series (F-Truck) is our specialty. See the Ford F-Series page or call us for a part."],
  ["Can I enquire about a vehicle?", "Every vehicle page has a Call button and an enquiry form. We'll get back to you as soon as we can."],
  ["Can parts be sent to me?", "Ask us when you enquire. We'll confirm freight options and cost for your location."],
];

export default function Home() {
  return (
    <>
      <HeroSlider phone={site.phoneMobile} phoneHref={tel(site.phoneMobile)} photos={heroPhotos()}>
        <form className="search-box" action="/parts" method="get">
          <select name="make" defaultValue="" aria-label="Make">
            <option value="">Any make</option>
            {brands.map((b) => <option key={b}>{b}</option>)}
          </select>
          <select name="category" defaultValue="" aria-label="Part type">
            <option value="">Any part type</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
          <input name="q" placeholder="Model or part (e.g. Ranger headlight)" aria-label="Keyword" className="sb-wide" />
          <button className="btn btn-red">Search parts</button>
        </form>

        <div className="stats">
          <div><b>{categories.length}</b><span>Part categories</span></div>
          <div><b>{brands.length}+</b><span>Makes covered</span></div>
          <div><b>F-Series</b><span>Specialists</span></div>
          <div><b>1 call</b><span>Fast quotes</span></div>
        </div>
      </HeroSlider>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">Shop by vehicle type</span><h2>What are you driving?</h2></div>
          </div>
          <div className="vt-grid">
            {vehicleTypes.map((t) => (
              <Link key={t.name} className="vt" href={`/vehicles?body=${encodeURIComponent(t.body)}`}>
                <span className="vt-ic">{t.icon}</span>
                <b>{t.name}</b>
                <span className="vt-go">View stock →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">Shop by part type</span><h2>Find the part you need</h2></div>
            <Link className="link-more" href="/parts">All parts →</Link>
          </div>
          <div className="cat-grid">
            {categories.map((c) => (
              <Link key={c.slug} className="cat" href={`/parts?category=${c.slug}`}>
                <span className="ic">{c.icon}</span>{c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">Newly listed</span><h2>Vehicles for sale</h2></div>
            <Link className="link-more light" href="/vehicles">View all vehicles →</Link>
          </div>
          <div className="grid">
            {vehicles.slice(0, 3).map((v) => <VehicleCard key={v.slug} v={v} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">Latest stock</span><h2>Featured parts</h2></div>
            <Link className="link-more" href="/parts">Browse all parts →</Link>
          </div>
          <div className="grid">
            {parts.slice(0, 6).map((p) => <PartCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">All makes</span><h2>Browse by make</h2></div>
          </div>
          <div className="marquee">
            <div className="marquee-track">
              {[...brands, ...brands].map((b, i) => <BrandTile key={b + i} name={b} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">Why choose us</span><h2>Local wreckers you can call</h2></div>
          </div>
          <div className="why-grid">
            <div className="why"><i>📞</i><h3>Talk to a person</h3><p>Call for a quick answer on fitment, price and availability.</p></div>
            <div className="why"><i>🔍</i><h3>More than what's online</h3><p>The yard holds far more than the listings — just ask.</p></div>
            <div className="why"><i>🛻</i><h3>Ford F-Series specialists</h3><p>F100 to F350 — a dedicated section for F-Truck owners.</p></div>
            <div className="why"><i>💸</i><h3>Save on genuine parts</h3><p>Quality used parts at a fraction of the new price.</p></div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">Simple process</span><h2>How it works</h2></div>
          </div>
          <div className="steps">
            <div className="step"><b>1</b><h3>Search or call</h3><p>Find the part or vehicle online, or ring us on {site.phoneMobile}.</p></div>
            <div className="step"><b>2</b><h3>We confirm fitment &amp; price</h3><p>We check the yard and give you a quick quote.</p></div>
            <div className="step"><b>3</b><h3>Pick up or freight</h3><p>Collect from us, or ask about freight to your location.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container faq-wrap">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 style={{ margin: "8px 0 12px" }}>Common questions</h2>
            <p style={{ color: "#6b7280" }}>Still not sure? Call us — we're happy to help.</p>
          </div>
          <div>
            {faqs.map(([q, a]) => (
              <details key={q} className="faq">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">Direct contact</span><h2>Talk to us your way</h2></div>
          </div>
          <div className="connect-grid">
            <a className="connect c-call" href={tel(site.phoneMobile)}><b>📞 Call now</b><span>{site.phoneMobile}</span></a>
            <a className="connect c-wa" href={waLink()} target="_blank" rel="noopener noreferrer"><b>💬 WhatsApp</b><span>Message us instantly</span></a>
            <Link className="connect c-enq" href="/contact"><b>✉️ Send enquiry</b><span>We'll reply quickly</span></Link>
            <div className="connect c-soc"><b>Find us online</b><SocialRow dark /></div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <div>
            <h2>Can't see the part you need?</h2>
            <p>Call us — our yard has far more than what's listed online.</p>
          </div>
          <a className="btn" href={tel(site.phoneMobile)}>📞 Call {site.phoneMobile}</a>
        </div>
      </section>
    </>
  );
}
