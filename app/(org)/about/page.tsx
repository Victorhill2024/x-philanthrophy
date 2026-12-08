import Link from "next/link";
import type { Metadata } from "next";
import { Halftone, Sun, XMark } from "@/components/Deco";

export const metadata: Metadata = { title: "About" };

const BELIEFS = [
  ["Talent, not charity.", "Builders, not beneficiaries."],
  ["Paid, not free labour.", "Every placement pays."],
  ["Open books.", "If we can't show it, we didn't do it."],
  ["Build forward.", "Every builder lifts the next one."],
];

export default function About() {
  return (
    <>
      <section className="section grain" aria-labelledby="ab-h">
        <Halftone style={{ left: 0, top: 0, width: "70%", height: "70%" }} />
        <Sun size={360} style={{ right: "10%", top: "18%" }} />
        <XMark size={420} thick={88} style={{ right: "2%", top: "6%" }} />
        <div className="wrap above">
          <span className="mono eyebrow">About x.org</span>
          <h1 id="ab-h" className="display d-xl" style={{ maxWidth: "10ch" }}>
            Build the <span className="hl">builders.</span>
          </h1>
          <div className="glass card mt" style={{ maxWidth: 760 }}>
            <p className="lead" style={{ margin: 0 }}>
              We believe the people who will build Nigeria&apos;s future are already here. Most of them just haven&apos;t been given the door.
            </p>
            <p style={{ margin: 0 }}>
              x.org gives driven young Nigerians free training, real mentors and paid placements in the skills the AI era is hiring for. We fund it ourselves, through{" "}
              <Link href="/store">x.store</Link>, sponsors and partners, and we publish every naira.
            </p>
          </div>
        </div>
      </section>
      <section className="section bone grain" aria-labelledby="bel-h">
        <div className="wrap">
          <h2 id="bel-h" className="display d-l">What we believe</h2>
          <div className="grid-4 mt">
            {BELIEFS.map(([a, b]) => (
              <div key={a} className="card-line stack" style={{ gap: 8 }}>
                <span className="h3">{a}</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
          <p className="mono small muted mt">X is a working name. Registration as a Nigerian non-profit (Incorporated Trustees) is in progress.</p>
          <div className="row mt">
            <Link className="btn btn-y" href="/apply">Apply as a builder</Link>
            <Link className="btn btn-o" href="/donate">Sponsor a builder</Link>
          </div>
        </div>
      </section>
    </>
  );
}
