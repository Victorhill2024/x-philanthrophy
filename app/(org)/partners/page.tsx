import type { Metadata } from "next";
import { Halftone, Sun } from "@/components/Deco";
import { Field, PreviewForm } from "@/components/PreviewForm";

export const metadata: Metadata = { title: "Partners" };

const WAYS = [
  { n: "01", t: "Host a placement", d: "Get trained, mentored talent for 12 weeks of real work. We screen, train and manage the stipend.", cta: "Host a builder", tone: "card-k" },
  { n: "02", t: "Co-fund stipends", d: "Cover half a builder's stipend. It's paid through us, so builders are always paid on time.", cta: "Co-fund", tone: "card-y" },
  { n: "03", t: "Run a giving drive", d: "Your team gives quality items they no longer use. We sell them on x.store and the profits fund builders. We send you an impact report.", cta: "Start a drive", tone: "glass" },
  { n: "04", t: "Run x.store in your city", d: "Fund and run a store location. We supply the stock, brand and systems.", cta: "Operate", tone: "glass", href: "#operate" },
];

export default function Partners() {
  const logos = Array.from({ length: 6 }, (_, i) => <div key={i}>Partner logo {i + 1}</div>);
  return (
    <>
      <section className="section grain" aria-labelledby="pt-h">
        <Halftone style={{ right: 0, top: 0, width: "65%", height: "60%" }} />
        <Sun size={340} style={{ right: "6%", top: "28%" }} />
        <div className="wrap above">
          <span className="mono eyebrow">For companies · startups · agencies · operators</span>
          <h1 id="pt-h" className="display d-xl">
            Host a builder. <span className="hl">Hire the future.</span>
          </h1>
          <p className="lead mt">Four ways to partner. Every one ends with a young Nigerian in real work.</p>
          <div className="doors mt">
            {WAYS.map((w) => (
              <a key={w.n} href={w.href ?? "#talk"} className={"card door hover-lift " + w.tone}>
                <span className="card-num">{w.n}</span>
                <h2 className="h3">{w.t}</h2>
                <p style={{ margin: 0 }}>{w.d}</p>
                <span className="link-arrow tagline">{w.cta} →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="logos" aria-label="Partner logos (placeholders)">
        <div className="logos-track" style={{ padding: "0 0 64px" }}>
          {logos}
          {logos}
        </div>
      </section>

      <section id="operate" className="section dark grain" aria-labelledby="op-h">
        <Sun size={380} className="hide-sm" style={{ right: "-8%", top: "-14%", opacity: 0.9 }} />
        <div className="wrap above">
          <span className="mono eyebrow">New · Operator Partners</span>
          <h2 id="op-h" className="display d-xl" style={{ maxWidth: "12ch" }}>
            Run <span className="y">x.store</span> in your city.
          </h2>
          <p className="lead mt" style={{ color: "#d9d9d9" }}>
            We choose the cities. You know the ground. Together we open a store that pays for itself <b style={{ color: "#fff" }}>and</b> pays for futures.
          </p>
          <div className="grid-3 mt">
            <article className="card glass-dark">
              <span className="mono small y">You</span>
              <h3 className="h3">The location</h3>
              <p style={{ margin: 0, color: "#c9c9c9" }}>Rent, power, staff and fit-out. You run the floor and keep 70–75% of every sale.</p>
            </article>
            <article className="card glass-dark">
              <span className="mono small y">Us</span>
              <h3 className="h3">The engine</h3>
              <p style={{ margin: 0, color: "#c9c9c9" }}>A steady supply of hand-picked, 12-point-checked stock, plus the brand, the store design kit, the POS, the online shop and staff training.</p>
            </article>
            <article className="card card-y">
              <span className="mono small">The builders</span>
              <h3 className="h3">25% → 30%</h3>
              <p style={{ margin: 0 }}>25% of every sale for your first 6 months, then 30%, goes straight to x.org, split automatically at payment and shown on the public ledger.</p>
            </article>
          </div>
          <div className="mt split-bar" aria-label="Every ₦100 of sales: ₦70 to ₦75 to the operator, ₦25 to ₦30 to x.org">
            <div style={{ flex: 72, background: "#2a2a2a" }}>OPERATOR · ₦70–75 OF EVERY ₦100</div>
            <div style={{ flex: 28, background: "#ffd400", color: "#0a0a0a" }}>x.org · ₦25–30</div>
          </div>
          <div className="grid-2 mt" style={{ alignItems: "start" }}>
            <div className="stack">
              <p className="mono small muted-dark" style={{ margin: 0 }}>Opening first</p>
              <p className="display d-m" style={{ margin: 0 }}>Lagos → Abuja → Port Harcourt → Ibadan</p>
              <p style={{ color: "#c9c9c9", margin: 0 }}>Ideal operators already have space: malls, hubs, co-working spaces, retailers.</p>
            </div>
            <div className="card glass-dark">
              <PreviewForm tone="dark" submit="Apply to operate →" done="We'd send you the operator pack and book a first call within a week.">
                <Field label="Organisation" name="org" />
                <Field label="City" name="city" as="select" options={["Lagos", "Abuja", "Port Harcourt", "Ibadan", "Other"]} />
                <Field label="Do you already have space?" name="space" as="select" options={["Yes, we have a site", "We're looking", "Not yet"]} />
                <Field label="Email" name="email" type="email" />
              </PreviewForm>
            </div>
          </div>
        </div>
      </section>

      <section id="talk" className="section bone grain" aria-labelledby="t-h">
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <div className="stack">
            <h2 id="t-h" className="display d-l">Book a <span className="hl">20-minute call.</span></h2>
            <p className="lead">Tell us how you&apos;d like to partner and we&apos;ll come back with a plan. Or download the partner pack (PDF, coming soon).</p>
          </div>
          <div className="glass card">
            <PreviewForm submit="Book a 20-min call" done="You'd get a calendar link to pick a time.">
              <Field label="Name" name="name" />
              <Field label="Company" name="company" />
              <Field label="Work email" name="email" type="email" />
              <Field label="I'm interested in" name="way" as="select" options={["Hosting a placement", "Co-funding stipends", "A giving drive", "Running x.store in my city"]} />
            </PreviewForm>
          </div>
        </div>
      </section>
    </>
  );
}
