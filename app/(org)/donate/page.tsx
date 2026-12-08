import Link from "next/link";
import type { Metadata } from "next";
import { Halftone, Sun, XMark } from "@/components/Deco";
import { DonatePanel } from "@/components/DonatePanel";

export const metadata: Metadata = { title: "Donate" };

export default function Donate() {
  return (
    <section className="section yellow-bg grain" aria-labelledby="d-h" style={{ minHeight: "86vh" }}>
      <Halftone style={{ left: 0, top: 0, width: "100%", height: "100%" }} />
      <Sun size={460} style={{ right: "-4%", bottom: "-12%", background: "rgba(255,255,255,0.55)" }} />
      <XMark size={380} thick={76} top="white" style={{ left: "6%", bottom: "-4%", opacity: 0.9 }} />
      <div className="wrap grid-2 above" style={{ alignItems: "start" }}>
        <div className="stack" style={{ gap: 28 }}>
          <span className="mono eyebrow" style={{ color: "#0a0a0a", margin: 0 }}>Donate · be the guide in someone&apos;s story</span>
          <h1 id="d-h" className="display d-xl">Be the reason someone builds.</h1>
          <p className="lead">
            ₦450,000 takes one builder from application to a paid placement: training, a mentor, data and a stipend. <i>(Estimated cost per builder.)</i>
          </p>
          <div className="glass-dark card">
            <span className="mono small y">Or give quality items</span>
            <p style={{ margin: 0 }}>Clothes, shoes and bags today (gadgets soon). We sell them on x.store and the profits fund builders.</p>
            <Link href="/store/about#pickup" className="link-arrow y" style={{ alignSelf: "flex-start" }}>Book a pickup ↗</Link>
          </div>
        </div>
        <DonatePanel />
      </div>
    </section>
  );
}
