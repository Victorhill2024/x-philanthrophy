import Link from "next/link";
import { Garment } from "@/components/Garment";
import { Ticker } from "@/components/Deco";
import { Curtain } from "@/components/StoreChrome";
import { Tile } from "@/components/Tile";
import { PreviewForm, Field } from "@/components/PreviewForm";
import { PIECES, RAILS, naira } from "@/lib/pieces";

export default function StoreHome() {
  const hang = (dupe: boolean) =>
    PIECES.map((p) => (
      <Link
        key={(dupe ? "b" : "a") + p.id}
        href={`/store/piece/${p.id}`}
        className={"hang" + (dupe ? " dupe" : "")}
        aria-label={`${p.name}, ${naira(p.price)}`}
        tabIndex={dupe ? -1 : undefined}
        aria-hidden={dupe || undefined}
      >
        <Garment shape={p.shape} color={p.color} width={180} hanger="#b8b8b8" />
        <span className="price">{naira(p.price)}</span>
        <span className="hang-name">{p.name}</span>
      </Link>
    ));
  return (
    <>
      <Curtain />
      <section className="aisle" aria-labelledby="hero-h">
        <span className="aisle-ghost" aria-hidden="true">THE AISLE</span>
        <div className="wrap row" style={{ justifyContent: "space-between", position: "relative", zIndex: 2 }}>
          <span className="mono small y">Friday drop 01 · live</span>
          <span className="mono small muted-dark">Hover to lift · every piece is 1 of 1</span>
        </div>
        <div className="rail">
          <div className="rail-track">
            {hang(false)}
            {hang(true)}
          </div>
        </div>
        <div className="aisle-foot">
          <div className="wrap aisle-foot-grid">
            <h1 id="hero-h" className="display d-xl rise">
              Quality,
              <br />
              <span className="y">at its cheapest.</span>
            </h1>
            <div className="stack rise" style={{ gap: 22 }}>
              <p className="lead" style={{ color: "#d9d9d9" }}>
                Hand-picked pieces from top labels, each checked on 12 points and priced so you don&apos;t have to think twice.
              </p>
              <div className="row">
                <Link href="/store/shop" className="btn btn-y">Shop the drop</Link>
                <Link href="/store/stores" className="btn btn-ow">Find a store</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Ticker tone="yellow" items={["NEW DROP EVERY FRIDAY", "CHECKED 12/12", "PREMIUM. WITHOUT THE PREMIUM.", "1 OF 1, WHEN IT'S GONE IT'S GONE", "DELIVERY ACROSS [CITY]"]} />

      <section className="section" aria-labelledby="why-h">
        <div className="wrap">
          <span className="mono eyebrow">Why it&apos;s different</span>
          <h2 id="why-h" className="display d-l">
            The bar is high. <span className="y">The price isn&apos;t.</span>
          </h2>
          <div className="pillars mt">
            <div className="pillar stack" style={{ gap: 8 }}>
              <span className="h3">Hand-picked.</span>
              <p className="muted-dark" style={{ margin: 0 }}>Most pieces don&apos;t make the rail. The ones that do are the best of the best.</p>
            </div>
            <div className="pillar stack" style={{ gap: 8 }}>
              <span className="h3">Checked 12/12.</span>
              <p className="muted-dark" style={{ margin: 0 }}>Fabric, seams, zips, buttons, stains, smell, colour, fit, measurements, label, wash and steam, and a final look. Every piece. Every time.</p>
            </div>
            <div className="pillar stack" style={{ gap: 8 }}>
              <span className="h3">1 of 1.</span>
              <p className="muted-dark" style={{ margin: 0 }}>No restocks, no repeats. If you love it, take it.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#121212" }} aria-labelledby="gap-h">
        <div className="wrap grid-2">
          <div className="stack">
            <span className="mono eyebrow" style={{ margin: 0 }}>The price gap</span>
            <h2 id="gap-h" className="display d-l">
              Same label. <span className="y">Fraction of the price.</span>
            </h2>
            <p className="lead" style={{ color: "#c9c9c9" }}>Every tag shows what the piece would cost new, so you can see what you&apos;re saving.</p>
          </div>
          <div className="stack" style={{ alignItems: "flex-start" }}>
            <span className="gap-tag">
              <s>Retail ~₦95,000</s> → <span className="y">₦12,000</span>
            </span>
            <span className="mono small muted-dark">Retail prices are estimates for the same item new.</span>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="rails-h">
        <div className="wrap">
          <span className="mono eyebrow">Shop by rail</span>
          <h2 id="rails-h" className="sr-only">Shop by rail</h2>
          <nav className="rails-nav" aria-label="Rails">
            {RAILS.map((r) => (
              <Link key={r} href={`/store/shop?rail=${r}`}>{r}</Link>
            ))}
          </nav>
          <div className="shop-grid mt">
            {PIECES.slice(0, 8).map((p) => (
              <Tile key={p.id} p={p} />
            ))}
          </div>
          <div className="row mt">
            <Link href="/store/shop" className="btn btn-y">See all pieces</Link>
          </div>
        </div>
      </section>

      <section id="drop" className="section yellow-bg grain" style={{ color: "#0a0a0a" }} aria-labelledby="drop-h">
        <div className="wrap grid-2 above">
          <div className="stack">
            <h2 id="drop-h" className="display d-xl">Every Friday, 6pm.</h2>
            <p className="lead">New pieces land on the rail every Friday. Get the alert before everyone else.</p>
          </div>
          <PreviewForm button="btn-k" submit="Notify me" done="You'd get a WhatsApp or email alert before each Friday drop.">
            <Field label="Your email or WhatsApp" name="contact" />
          </PreviewForm>
        </div>
      </section>
    </>
  );
}
