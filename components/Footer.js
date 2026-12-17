import Link from "next/link";
import { site, tel, waLink } from "@/data/site";
import FloatingContact from "./FloatingContact";
import { SocialRow } from "./ContactActions";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="cols">
            <div>
              <h4>{site.name}</h4>
              <p>{site.tagline}</p>
              <p style={{ marginTop: 12 }}>
                <a href={tel(site.phoneMobile)}>{site.phoneMobile}</a><br />
                <a href={tel(site.phoneLandline)}>{site.phoneLandline}</a>
              </p>
              <SocialRow />
            </div>
            <div>
              <h4>Browse</h4>
              <ul>
                <li><Link href="/vehicles">Vehicles for sale</Link></li>
                <li><Link href="/parts">Used car parts</Link></li>
                <li><Link href="/ford-f-series">Ford F-Series</Link></li>
                <li><Link href="/contact">Enquiry</Link></li>
              </ul>
            </div>
            <div>
              <h4>Find us</h4>
              <ul>
                <li><a href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
                <li><a href={site.social.gumtree} target="_blank" rel="noopener noreferrer">Gumtree</a></li>
                <li><a href={site.social.tradingPost} target="_blank" rel="noopener noreferrer">Trading Post</a></li>
              </ul>
            </div>
            <div>
              <h4>Opening hours</h4>
              <ul>
                {site.hours.map(([d, h]) => (
                  <li key={d}>{d}: {h}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="copy">
            <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
            <span>{site.address}</span>
          </div>
        </div>
      </footer>
      <FloatingContact />
    </>
  );
}
