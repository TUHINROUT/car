import { site, tel, waLink } from "@/data/site";
import { PhoneIcon, ChatIcon, FacebookIcon, TagIcon } from "./Icons";

// Call + WhatsApp buttons. Pass a subject to prefill the WhatsApp message.
export default function ContactActions({ subject }) {
  const msg = subject ? `Hi, I'm enquiring about: ${subject}` : undefined;
  return (
    <div className="ca">
      <a className="btn btn-red" href={tel(site.phoneMobile)}><PhoneIcon width="18" height="18" /> Call {site.phoneMobile}</a>
      <a className="btn btn-wa" href={waLink(msg)} target="_blank" rel="noopener noreferrer"><ChatIcon width="20" height="20" /> WhatsApp</a>
    </div>
  );
}

export function SocialRow({ dark = false }) {
  const items = [
    { href: site.social.facebook, label: "Facebook", icon: <FacebookIcon /> },
    { href: site.social.gumtree, label: "Gumtree", icon: <TagIcon label="G" /> },
    { href: site.social.tradingPost, label: "Trading Post", icon: <TagIcon label="TP" /> },
    { href: waLink(), label: "WhatsApp", icon: <ChatIcon width="18" height="18" /> },
  ];
  return (
    <div className={"social-row" + (dark ? " dark" : "")}>
      {items.map((i) => (
        <a key={i.label} href={i.href} target="_blank" rel="noopener noreferrer" aria-label={i.label} title={i.label}>
          {i.icon}<span>{i.label}</span>
        </a>
      ))}
    </div>
  );
}
