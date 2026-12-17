"use client";
import { useState } from "react";
import Link from "next/link";
import { site, tel, waLink } from "@/data/site";
import { PhoneIcon, ChatIcon, MailIcon, FacebookIcon, TagIcon } from "./Icons";

// Small premium contact dock fixed to the right edge of every page.
export default function FloatingContact() {
  const [open, setOpen] = useState(true);
  return (
    <aside className={"fc" + (open ? "" : " closed")} aria-label="Quick contact">
      <button className="fc-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Hide contact buttons" : "Show contact buttons"}>
        {open ? "›" : "‹"}
      </button>
      <div className="fc-inner">
        <a className="fc-b fc-call" href={tel(site.phoneMobile)} aria-label="Call now">
          <PhoneIcon /><em>Call {site.phoneMobile}</em>
        </a>
        <a className="fc-b fc-wa" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <ChatIcon /><em>WhatsApp us</em>
        </a>
        <Link className="fc-b fc-mail" href="/contact" aria-label="Send enquiry">
          <MailIcon /><em>Send enquiry</em>
        </Link>
        <span className="fc-sep" />
        <a className="fc-b fc-s" href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /><em>Facebook</em></a>
        <a className="fc-b fc-s" href={site.social.gumtree} target="_blank" rel="noopener noreferrer" aria-label="Gumtree"><TagIcon label="G" /><em>Gumtree</em></a>
        <a className="fc-b fc-s" href={site.social.tradingPost} target="_blank" rel="noopener noreferrer" aria-label="Trading Post"><TagIcon label="TP" /><em>Trading Post</em></a>
      </div>
    </aside>
  );
}
