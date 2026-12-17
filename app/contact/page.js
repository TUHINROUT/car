import { site, tel } from "@/data/site";
import EnquiryForm from "@/components/EnquiryForm";
import ContactActions, { SocialRow } from "@/components/ContactActions";

export const metadata = { title: "Contact & Enquiry" };

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="container"><h1>Contact us</h1><p>Call for the fastest response, or send an enquiry below.</p></div>
      </section>
      <section className="section">
        <div className="container two-col">
          <div className="prose">
            <h2 style={{ marginBottom: 14 }}>Get in touch</h2>
            <p><b>Mobile:</b> <a href={tel(site.phoneMobile)}>{site.phoneMobile}</a></p>
            <p><b>Phone:</b> <a href={tel(site.phoneLandline)}>{site.phoneLandline}</a></p>
            <p><b>Email:</b> {site.email}</p>
            <div style={{ margin: "16px 0" }}><ContactActions /></div>
            <SocialRow dark />
            <p><b>Address:</b> {site.address}</p>
            <h3 style={{ margin: "22px 0 8px" }}>Opening hours</h3>
            {site.hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}
          </div>
          <div className="panel" style={{ position: "static" }}>
            <h3 style={{ marginBottom: 14 }}>Send an enquiry</h3>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
