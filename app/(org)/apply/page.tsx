import type { Metadata } from "next";
import { Halftone, Portrait, XMark } from "@/components/Deco";
import { Field, PreviewForm } from "@/components/PreviewForm";

export const metadata: Metadata = { title: "Apply" };

export default function Apply() {
  return (
    <>
      <section className="section grain" aria-labelledby="a-h">
        <Halftone style={{ left: 0, top: 0, width: "60%", height: "60%" }} />
        <div className="wrap grid-2 above" style={{ alignItems: "start" }}>
          <div className="stack" style={{ gap: 28 }}>
            <span className="mono eyebrow" style={{ margin: 0 }}>Apply · Cohort 01 · applications open [DATE]</span>
            <h1 id="a-h" className="display d-xl">
              You bring the drive. <span className="hl">We bring the door.</span>
            </h1>
            <div className="grid-2" style={{ alignItems: "start", gap: 32 }}>
              <div>
                <span className="mono small muted">It&apos;s for you if</span>
                <ul className="fors">
                  <li>You&apos;re 18–35, live in Nigeria and want to build in tech.</li>
                  <li>You can&apos;t easily pay for training, but you can give 15+ hours a week.</li>
                  <li>You have no degree or tech background? Fine. Curiosity and grit count.</li>
                </ul>
              </div>
              <div>
                <span className="mono small muted" style={{ display: "block", marginBottom: 12 }}>You get, free</span>
                <ul className="checks">
                  <li>10 weeks of live training and real projects</li>
                  <li>A working mentor for the whole journey</li>
                  <li>Data and device support</li>
                  <li>
                    A 12-week <u>paid</u> placement
                  </li>
                  <li>A first-day outfit, on us</li>
                </ul>
              </div>
            </div>
          </div>
          <div style={{ position: "relative", minHeight: 520 }}>
            <XMark size={460} thick={96} style={{ right: -80, top: -40 }} />
            <Portrait label="Builder with laptop · B&W" style={{ position: "absolute", inset: "0 0 80px 60px", zIndex: 1 }} />
            <div className="glass card float" style={{ position: "absolute", left: 0, bottom: 0, width: 320, zIndex: 3 }}>
              <span className="mono small">Don&apos;t let “no experience”</span>
              <span className="h3" style={{ fontSize: 22 }}>be the end of your story. Make it the start.</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section bone grain" aria-labelledby="f-h" id="form">
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <div className="stack">
            <h2 id="f-h" className="display d-l">Apply for <span className="hl">Cohort 01.</span></h2>
            <p className="lead">About 20 minutes. Works on low data. We reply to everyone.</p>
            <p className="mono small muted">The full application is a short multi-step form that saves as you go. This preview shows the first step.</p>
          </div>
          <div className="glass card">
            <PreviewForm submit="Apply for Cohort 01 →" done="Your application would be saved and you'd get a WhatsApp confirmation within minutes.">
              <Field label="Full name" name="name" />
              <Field label="WhatsApp number" name="phone" type="tel" placeholder="+234" />
              <Field label="City" name="city" />
              <Field label="Track you want" name="track" as="select" options={["AI Product Management", "Product Design", "Copywriting & Content", "Applied AI Skills"]} />
              <Field label="In two lines: what do you want to build?" name="why" as="textarea" />
            </PreviewForm>
          </div>
        </div>
      </section>
    </>
  );
}
