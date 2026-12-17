"use client";
import Link from "next/link";
import { useState } from "react";
import { site, tel } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>{site.address} · Mon-Fri 8-5 · Sat 8-12</span>
          <span>
            Call us: <a href={tel(site.phoneMobile)}>{site.phoneMobile}</a> ·{" "}
            <a href={tel(site.phoneLandline)}>{site.phoneLandline}</a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="container">
          <Link href="/" className="logo" onClick={close}>
            <b>Eumundi Noosa</b>
            <span>Auto Wreckers</span>
          </Link>
          <nav className={"nav" + (open ? " open" : "")}>
            <Link href="/vehicles" onClick={close}>Vehicles</Link>
            <Link href="/parts" onClick={close}>Parts</Link>
            <Link href="/ford-f-series" onClick={close}>Ford F-Series</Link>
            <Link href="/about" onClick={close}>About</Link>
            <Link href="/contact" onClick={close}>Contact</Link>
          </nav>
          <div className="header-cta">
            <a className="btn btn-red" href={tel(site.phoneMobile)}>📞 Call Now</a>
            <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
          </div>
        </div>
      </header>
    </>
  );
}
