"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/programmes", label: "Programmes" },
  { href: "/#how", label: "How it works", hide: true },
  { href: "/partners", label: "Partners" },
  { href: "/ledger", label: "Ledger" },
  { href: "/about", label: "About", hide: true },
];

export function OrgNav() {
  const path = usePathname();
  return (
    <header className="nav nav-light">
      <div className="wrap nav-in">
        <Link href="/" className="logo" aria-label="x.org home">
          x<b>.org</b>
        </Link>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={l.hide ? "hide-m" : ""} aria-current={path === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/apply" className="btn btn-o btn-sm">Apply</Link>
          <Link href="/donate" className="btn btn-y btn-sm">Donate</Link>
        </nav>
      </div>
    </header>
  );
}

export function OrgFooter() {
  return (
    <footer className="footer dark grain">
      <div className="wrap above">
        <div className="footer-grid">
          <div className="stack">
            <span className="logo">x<b>.org</b></span>
            <p className="display d-m" style={{ margin: 0 }}>Build the <span className="y">builders.</span></p>
            <p className="muted-dark" style={{ margin: 0, maxWidth: 420 }}>A Nigerian non-profit (registration in progress). Free tech training, real mentors and paid placements for young Nigerians.</p>
          </div>
          <ul aria-label="x.org">
            <li><Link href="/programmes">Programmes</Link></li>
            <li><Link href="/apply">Apply</Link></li>
            <li><Link href="/partners">Partners</Link></li>
            <li><Link href="/ledger">Ledger</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
          <ul aria-label="More">
            <li><Link href="/donate">Donate</Link></li>
            <li><Link href="/partners#operate">Run x.store in your city</Link></li>
            <li><Link href="/store">x.store ↗</Link></li>
            <li><a href="mailto:hello@example.org">Contact</a></li>
          </ul>
        </div>
        <div className="footer-base mono small">
          <span>CONCEPT PREVIEW · WORKING NAME · NOT YET TRADING</span>
          <span>EVERY NAIRA, IN PUBLIC</span>
        </div>
      </div>
    </footer>
  );
}
