import Link from "next/link";
import { d } from "@/lib/ui";
import { Halftone, Portrait, Sun, Ticker, XMark } from "@/components/Deco";

const STEPS = [
  { n: "01", t: "Apply", d: "20 minutes online. A short task and a friendly call. No degree needed.", w: "WEEKS 1–3" },
  { n: "02", t: "Learn & build", d: "10 weeks of live classes and real projects, with a working mentor by your side.", w: "10 WEEKS", current: true },
  { n: "03", t: "Get placed & paid", d: "12 weeks inside a partner company, with a monthly stipend.", w: "12 WEEKS · PAID" },
];

const PATHS = [
  { track: "AI PRODUCT", from: "Pharmacy grad", to: "AI product manager" },
  { track: "PRODUCT DESIGN", from: "POS agent", to: "UI designer" },
  { track: "COPYWRITING", from: "Teacher", to: "Content strategist" },
];

const DOORS = [
  { k: "Apply", d: "You're 18–35 and ready to build.", cta: "Apply", href: "/apply", tone: "card-y" },
  { k: "Sponsor", d: "Fund a builder from start to paid placement.", cta: "Donate", href: "/donate", tone: "card-k" },
  { k: "Host", d: "Give a trained builder 12 weeks of real work.", cta: "Host", href: "/partners", tone: "glass" },
  { k: "Operate", d: "Run x.store in your city.", cta: "Operate", href: "/partners#operate", tone: "glass" },
];

export default function OrgHome() {
  return (
    <>
      {/* HERO */}
      <section className="org-hero grain" aria-labelledby="hero-h">
        <Halftone style={{ left: 0, top: 0, width: "60%", height: "80%" }} />
        <div className="wrap org-hero-grid">
          <div className="stack above" style={{ gap: 28 }}>
            <h1 id="hero-h" className="display d-xl rise">
              We build
              <br />
              <span className="hl">the people</span>
              <br />
              who build
              <br />
              the future.
            </h1>
            <p className="lead rise" style={d(2)}>
              Free tech training, real mentors and paid placements for young Nigerians ready to build what&apos;s next.
            </p>
            <div className="row rise" style={d(3)}>
              <Link className="btn btn-y" href="/apply">Apply as a builder</Link>
              <Link className="btn btn-o" href="/donate">Sponsor a builder</Link>
            </div>
            <div className="trust mono small rise" style={d(4)}>
              <span>Free for builders</span>
              <span aria-hidden="true">·</span>
              <span>Paid placements</span>
              <span aria-hidden="true">·</span>
              <span>Every naira public</span>
            </div>
          </div>
          <div className="org-hero-media">
            <XMark size={560} thick={110} style={{ right: -120, top: -60 }} />
            <Portrait label="Builder portrait · B&W · warm light" />
            <figure className="quote-card glass float" style={{ margin: 0 }}>
              <span className="mono small">[NAME] · COHORT 01 · AI PRODUCT</span>
              <q>I was ready. I just needed someone to open the door.</q>
              <span className="from-to">
                Pharmacy grad <b>→</b> AI product manager
              </span>
              <figcaption className="mono small muted">ILLUSTRATIVE · REAL WORDS AFTER COHORT 01</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <Ticker items={["COHORT 01 APPLICATIONS OPEN [DATE]", "TARGET: [20] BUILDERS IN YEAR ONE", "FREE FOR BUILDERS", "PAID PLACEMENTS", "POWERED BY x.store"]} />

      {/* PROBLEM */}
      <section className="section problem grain" aria-labelledby="problem-h">
        <Halftone style={{ right: 0, top: 0, width: "50%", height: "70%" }} />
        <div className="wrap grid-2 above">
          <div>
            <span className="mono eyebrow">The problem</span>
            <h2 id="problem-h" className="display d-l">
              Talent is everywhere. <span className="hl">Opportunity</span> isn&apos;t. Yet.
            </h2>
          </div>
          <div className="glass card" style={{ padding: "clamp(24px,3vw,40px)" }}>
            <p className="lead" style={{ margin: 0 }}>
              Millions of young Nigerians are sharp, hungry and ready. What they hit is a closed door: no experience, no job; no job, no experience.
              Courses cost too much. Data costs too much. Nobody opens the first door.
            </p>
            <p className="display d-m" style={{ margin: "8px 0 0" }}>
              <span className="hl">We do.</span>
            </p>
          </div>
        </div>
      </section>

      {/* PLAN */}
      <section id="how" className="section bone grain" aria-labelledby="plan-h">
        <Halftone style={{ left: "30%", top: "10%", width: "70%", height: "90%" }} />
        <Sun size={420} style={{ left: "18%", top: "42%" }} />
        <XMark size={520} thick={100} style={{ right: "4%", top: "30%" }} />
        <div className="wrap above">
          <span className="mono eyebrow">How it works</span>
          <h2 id="plan-h" className="display d-l" style={{ maxWidth: "16ch" }}>
            Three steps from <span className="hl">ready</span> to hired.
          </h2>
          <div className="steps mt">
            {STEPS.map((s) => (
              <article key={s.n} className={"card glass step hover-lift" + (s.current ? " is-current" : "")}>
                <span className="card-num">{s.n}</span>
                <h3 className="h3">{s.t}</h3>
                <p style={{ margin: 0, color: "#2a2a2a" }}>{s.d}</p>
                <span className={"chip tagline"} style={s.current ? { background: "#0a0a0a", color: "#ffd400" } : undefined}>
                  {s.w}
                </span>
              </article>
            ))}
          </div>
          <p className="lead mt" style={{ fontWeight: 600 }}>
            Then step 04: you help lift the next one.
          </p>
        </div>
      </section>

      {/* TRACKS */}
      <section className="section grain" aria-labelledby="tracks-h">
        <div className="wrap">
          <div className="grid-2" style={{ alignItems: "end" }}>
            <div>
              <span className="mono eyebrow">The builder tracks</span>
              <h2 id="tracks-h" className="display d-l">
                Learn. Build. <span className="hl nw">Get paid.</span>
              </h2>
            </div>
            <p className="lead">Four tracks built for the jobs AI is creating. Cohort 01 runs two: [Track] and [Track].</p>
          </div>
          <div className="row mt" style={{ gap: 10 }}>
            {["AI Product Management", "Product Design", "Copywriting & Content", "Applied AI Skills"].map((t, i) => (
              <Link key={t} href="/programmes" className={"btn " + (i === 0 ? "btn-y" : "btn-o")}>
                {t}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SUCCESS */}
      <section className="section bone grain" aria-labelledby="paths-h">
        <div className="wrap">
          <span className="mono eyebrow">What success looks like</span>
          <h2 id="paths-h" className="display d-l">
            From overlooked <span className="hl">to hired.</span>
          </h2>
          <div className="paths mt">
            {PATHS.map((p, i) => (
              <article key={p.track} className="path stack hover-lift" style={{ gap: 12 }}>
                <div style={{ position: "relative" }}>
                  <span className="chip">{p.track}</span>
                  <Portrait label={`Portrait ${i + 1} · B&W`} />
                </div>
                <p className="h3" style={{ fontSize: 22 }}>
                  {p.from} <span className="hl">→</span> {p.to}
                </p>
              </article>
            ))}
          </div>
          <p className="mono small muted mt">Illustrative paths showing who the programme is for. Real builder stories, with consent, after Cohort 01.</p>
        </div>
      </section>

      {/* FUNDED */}
      <section className="section grain" aria-labelledby="funded-h">
        <Sun size={300} style={{ right: "8%", top: "12%" }} />
        <div className="wrap above">
          <div className="powered glass-dark" style={{ background: "rgba(10,10,10,0.9)" }}>
            <h2 id="funded-h" className="display d-m" style={{ whiteSpace: "nowrap" }}>
              Powered by <span className="y">x.store</span>
            </h2>
            <p style={{ margin: 0, color: "#c9c9c9" }}>
              x.org runs on its own engine. Our social enterprise, x.store, sells quality fashion at honest prices, and{" "}
              <b style={{ color: "#fff" }}>25–30% of every sale</b> comes straight to the Builders&apos; Fund. Fashion today; more categories tomorrow. Add
              sponsors and partners, and the doors keep opening.
            </p>
            <div className="stack" style={{ gap: 12 }}>
              <Link className="btn btn-y btn-sm" href="/ledger">See the ledger</Link>
              <Link className="btn btn-ow btn-sm" href="/store">Shop x.store ↗</Link>
            </div>
          </div>
        </div>
      </section>

      {/* DOORS */}
      <section className="section yellow-bg grain" aria-labelledby="doors-h">
        <Halftone style={{ left: 0, top: 0, width: "100%", height: "100%" }} />
        <div className="wrap above">
          <span className="mono eyebrow" style={{ color: "#0a0a0a" }}>Four ways in</span>
          <h2 id="doors-h" className="display d-l">Pick your door.</h2>
          <div className="doors mt">
            {DOORS.map((d) => (
              <Link key={d.k} href={d.href} className={"card door hover-lift " + d.tone}>
                <span className="display d-m">{d.k}</span>
                <p style={{ margin: 0 }}>{d.d}</p>
                <span className="link-arrow tagline">{d.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
