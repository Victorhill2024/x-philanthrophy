"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useBag } from "./Bag";

export function StoreNav() {
  const { ids } = useBag();
  const path = usePathname();
  const cur = (h: string) => (path === h ? "page" : undefined);
  return (
    <header className="nav nav-dark">
      <div className="wrap nav-in">
        <Link href="/store" className="logo logo-store" aria-label="x.store home">
          x<b>.store</b>
        </Link>
        <nav className="nav-links" aria-label="Store">
          <Link href="/store/shop" className="show-m" aria-current={cur("/store/shop")}>Shop</Link>
          <Link href="/store#drop" className="hide-m">The drop</Link>
          <Link href="/store/stores" className="hide-m" aria-current={cur("/store/stores")}>Stores</Link>
          <Link href="/store/about" aria-current={cur("/store/about")}>About</Link>
          <Link href="/store/bag" className="bag-badge" aria-label={`Bag, ${ids.length} items`}>
            BAG ({ids.length})
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function StoreFooter() {
  return (
    <footer className="footer" style={{ borderTop: "1px solid #2a2a2a" }}>
      <div className="wrap">
        <div className="footer-grid">
          <div className="stack">
            <span className="logo logo-store">x<b>.store</b></span>
            <p className="display d-m" style={{ margin: 0 }}>Premium. <span className="y">Without the premium.</span></p>
            <p className="muted-dark" style={{ margin: 0, maxWidth: 440 }}>
              Every order powers <b style={{ color: "#fff" }}>x.org</b>: free tech training and paid placements for young Nigerians.{" "}
              <Link href="/store/about" className="y">Learn more →</Link>
            </p>
          </div>
          <ul aria-label="Shop">
            <li><Link href="/store/shop">Shop</Link></li>
            <li><Link href="/store/stores">Stores</Link></li>
            <li><Link href="/store/about">About</Link></li>
          </ul>
          <ul aria-label="Help">
            <li><Link href="/store/about#delivery">Delivery &amp; returns</Link></li>
            <li><a href="mailto:hello@example.org">Contact</a></li>
            <li><Link href="/">x.org ↗</Link></li>
          </ul>
        </div>
        <div className="footer-base mono small" style={{ color: "#9a9a9a" }}>
          <span>CONCEPT PREVIEW · WORKING NAME · NOT YET TRADING</span>
          <span>CHECKED 12/12 · 1 OF 1</span>
        </div>
      </div>
    </footer>
  );
}

/** First-visit curtain: a tag swings in, then the screen wipes up. Once per session, skippable. */
export function Curtain() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("xstore-curtain")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem("xstore-curtain", "1");
    setShow(true);
    const t = setTimeout(() => setShow(false), 3100);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div className="curtain" aria-hidden="true">
      <button className="curtain-skip mono small" onClick={() => setShow(false)}>Skip intro →</button>
      <div className="tag">
        <span className="mono small">X-0001</span>
        <span className="tag-big">CHECKED 12/12</span>
      </div>
      <span className="mono small" style={{ color: "#9a9a9a", letterSpacing: "0.2em" }}>HAND-PICKED · 12-POINT CHECKED · 1 OF 1</span>
    </div>
  );
}
