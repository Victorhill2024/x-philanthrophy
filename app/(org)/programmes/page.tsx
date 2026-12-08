import Link from "next/link";
import type { Metadata } from "next";
import { Halftone } from "@/components/Deco";

export const metadata: Metadata = { title: "Programmes" };

const TRACKS = [
  { n: "01", t: "AI Product Management", d: "Discovery, PRDs, roadmaps and metrics, with AI tools in every step. Capstone: ship and measure a real feature with your partner team.", out: "Junior PM / APM roles", mentor: "Senior PM" },
  { n: "02", t: "Product Design", d: "Research, UX, UI and prototyping in Figma, with AI-assisted workflows.", out: "Junior product / UI designer", mentor: "Senior designer" },
  { n: "03", t: "Copywriting & Content", d: "Brand voice, conversion copy and content systems that work with AI.", out: "Copywriter, content strategist", mentor: "Content lead" },
  { n: "04", t: "Applied AI Skills", d: "Prompting, automation and AI operations for real teams.", out: "AI ops, automation and support roles", mentor: "AI practitioner" },
];

const PHASES = [
  { l: "APPLY 3W", f: 3, s: {} },
  { l: "SELECT 2W", f: 2, s: {} },
  { l: "LEARN · 8 WEEKS", f: 8, s: { background: "#0a0a0a", color: "#fff", borderColor: "#0a0a0a" } },
  { l: "BUILD 2W", f: 2, s: { background: "#595959", color: "#fff", borderColor: "#595959" } },
  { l: "PAID PLACEMENT · 12 WEEKS", f: 12, s: { background: "#ffd400", borderColor: "#0a0a0a" } },
];

export default function Programmes() {
  return (
    <>
      <section className="section grain" aria-labelledby="p-h">
        <Halftone style={{ right: 0, top: 0, width: "55%", height: "50%" }} />
        <div className="wrap above">
          <span className="mono eyebrow">The builder tracks · Cohort 01 runs two</span>
          <h1 id="p-h" className="display d-xl">
            Learn. Build. <span className="hl">Get paid.</span>
          </h1>
          <p className="lead mt">Four tracks built for the jobs AI is creating, not the ones it&apos;s replacing.</p>
          <div className="tracks mt">
            {TRACKS.map((t) => (
              <article key={t.n} className="track">
                <span className="track-n">{t.n}</span>
                <div className="stack" style={{ gap: 10 }}>
                  <h2 className="display d-m">{t.t}</h2>
                  <p style={{ margin: 0, maxWidth: 620 }}>{t.d}</p>
                </div>
                <dl className="track-meta mono small" style={{ margin: 0 }}>
                  <div><dt style={{ display: "inline" }}>Format · </dt><dd style={{ display: "inline", margin: 0 }}>Live cohort + projects</dd></div>
                  <div><dt style={{ display: "inline" }}>Mentor · </dt><dd style={{ display: "inline", margin: 0 }}>{t.mentor}</dd></div>
                  <div><dt style={{ display: "inline" }}>Outcome · </dt><dd style={{ display: "inline", margin: 0 }}>{t.out}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section bone grain" aria-labelledby="c-h">
        <div className="wrap">
          <span className="mono eyebrow">One cohort · about 6 months</span>
          <h2 id="c-h" className="display d-l">From application to payslip.</h2>
          <div className="timeline mt" role="list">
            {PHASES.map((p) => (
              <div role="listitem" key={p.l} style={{ flex: p.f, ...p.s }}>{p.l}</div>
            ))}
          </div>
          <p className="mono small mt" style={{ borderTop: "2px dashed #0a0a0a", paddingTop: 10 }}>
            Mentor paired from week 1 to the last day of placement · data and device support throughout
          </p>
          <div className="row mt">
            <Link className="btn btn-y" href="/apply">Apply for Cohort 01</Link>
            <Link className="btn btn-o" href="/partners">Host a builder</Link>
          </div>
        </div>
      </section>
    </>
  );
}
