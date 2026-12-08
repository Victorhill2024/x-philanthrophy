import Link from "next/link";
import type { Metadata } from "next";
import { Field, PreviewForm } from "@/components/PreviewForm";

export const metadata: Metadata = { title: "About x.store" };

export default function StoreAbout() {
  return (
    <>
      <section className="section grain dark" aria-labelledby="sa-h">
        <div className="wrap grid-2 above" style={{ alignItems: "start" }}>
          <div className="stack" style={{ gap: 24 }}>
            <span className="mono eyebrow" style={{ margin: 0 }}>About x.store</span>
            <h1 id="sa-h" className="display d-l">
              Where the best pieces <span className="y">find their next owner.</span>
            </h1>
            <p className="lead" style={{ color: "#e6e6e6" }}>
              x.store is the social enterprise of <Link href="/" className="y">x.org</Link>.
            </p>
            <p style={{ color: "#c9c9c9", margin: 0, maxWidth: 620 }}>
              Our pieces come from wardrobes across Nigeria and around the world: people and companies who give their quality clothes to x.org so they can fund
              something bigger. We sort every one by hand. Most don&apos;t make the cut. The ones that do are cleaned, steamed, checked on 12 points and priced to
              move.
            </p>
            <p style={{ color: "#c9c9c9", margin: 0, maxWidth: 620 }}>That&apos;s how you get top quality at the lowest price, and why every order matters.</p>
          </div>
          <div className="stack" style={{ gap: 20 }}>
            {[
              ["01", "Hand-picked.", "Only the best make the rail."],
              ["02", "Checked 12/12.", "We stand behind every piece."],
              ["03", "Every order builds.", "A share of every sale funds free tech training, mentors and paid placements for young Nigerians."],
            ].map(([n, t, d]) => (
              <div key={n} className="pillar row" style={{ alignItems: "flex-start", flexWrap: "nowrap", gap: 18 }}>
                <span className="display y" style={{ fontSize: 48, lineHeight: 0.9 }}>{n}</span>
                <div className="stack" style={{ gap: 6 }}>
                  <span className="h3">{t}</span>
                  <span style={{ color: "#c9c9c9" }}>{d}</span>
                </div>
              </div>
            ))}
            <Link href="/" className="btn btn-y" style={{ alignSelf: "flex-start" }}>Meet x.org: Build the builders ↗</Link>
          </div>
        </div>
      </section>
      <section id="pickup" className="section" style={{ background: "#121212" }} aria-labelledby="pu-h">
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <div className="stack">
            <h2 id="pu-h" className="display d-l">Got pieces worth <span className="y">passing on?</span></h2>
            <p className="lead" style={{ color: "#c9c9c9" }}>We collect from homes and offices across [city]. Quality clothes, shoes and bags.</p>
          </div>
          <PreviewForm tone="dark" submit="Book a pickup" done="We'd confirm a pickup slot on WhatsApp.">
            <Field label="Name" name="name" />
            <Field label="WhatsApp number" name="phone" type="tel" placeholder="+234" />
            <Field label="Area" name="area" />
            <Field label="Roughly how many pieces?" name="count" as="select" options={["Under 10", "10–30", "30–100", "An office drive (100+)"]} />
          </PreviewForm>
        </div>
      </section>
      <section id="delivery" className="section" aria-labelledby="dl-h">
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <h2 id="dl-h" className="display d-m">Delivery &amp; returns</h2>
          <div className="stack">
            <p style={{ margin: 0 }}><b>Delivery:</b> same day in [city] for orders before 2pm; 2–4 days elsewhere.</p>
            <p style={{ margin: 0 }}><b>Returns:</b> 7 days if it doesn&apos;t fit. Every piece is described with its condition grade, so you know exactly what you&apos;re getting.</p>
          </div>
        </div>
      </section>
    </>
  );
}
