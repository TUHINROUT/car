import { site, tel } from "@/data/site";

export const metadata = { title: "About Us" };

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="container"><h1>About {site.shortName}</h1><p>{site.tagline}</p></div>
      </section>
      <section className="section">
        <div className="container two-col">
          <div className="prose">
            <h2 style={{ marginBottom: 14 }}>Your local car wreckers</h2>
            <p>
              {site.name} supplies quality second-hand car parts and wrecked and used vehicles to customers
              across the Sunshine Coast, Noosa and Queensland. We carry parts for most popular makes and models,
              with a particular focus on Ford F-Series trucks.
            </p>
            <p>
              Every part is inspected before sale, and we're always happy to talk you through fitment over the phone.
              Freight is available Australia-wide.
            </p>
            <a className="btn btn-red" href={tel(site.phoneMobile)}>📞 {site.phoneMobile}</a>
          </div>
          <div className="prose">
            <h3 style={{ marginBottom: 10 }}>What we offer</h3>
            <p>• Used parts for most makes and models</p>
            <p>• Ford F-Series (F100–F350) specialists</p>
            <p>• Vehicles for sale</p>
            <p>• Quick phone quotes and Australia-wide freight</p>
          </div>
        </div>
      </section>
    </>
  );
}
