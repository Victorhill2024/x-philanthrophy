import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Stores" };

const CITIES = [
  { c: "[City]", d: "[Address] · Mon–Sat 10–7", open: true },
  { c: "Abuja", d: "Operator wanted", open: false },
  { c: "Port Harcourt", d: "Operator wanted", open: false },
  { c: "Ibadan", d: "Operator wanted", open: false },
];

export default function Stores() {
  return (
    <section className="section" aria-labelledby="st-h">
      <div className="wrap">
        <span className="mono eyebrow">Stores</span>
        <h1 id="st-h" className="display d-xl">Find <span className="y">x.store.</span></h1>
        <ul className="city-list mt">
          {CITIES.map((x) => (
            <li key={x.c}>
              <div className="stack" style={{ gap: 6 }}>
                <span className="city">{x.c}</span>
                <span className="mono small muted-dark">{x.d}</span>
              </div>
              <span className={"badge " + (x.open ? "status-open" : "status-soon")}>{x.open ? "OPEN" : "COMING SOON"}</span>
            </li>
          ))}
        </ul>
        <div className="card glass-dark mt" style={{ maxWidth: 720 }}>
          <span className="h3">Want to run x.store in your city?</span>
          <p style={{ margin: 0, color: "#c9c9c9" }}>We supply the stock, the brand and the systems. You bring the location.</p>
          <Link href="/partners#operate" className="btn btn-y btn-sm" style={{ alignSelf: "flex-start" }}>Become an operator →</Link>
        </div>
      </div>
    </section>
  );
}
