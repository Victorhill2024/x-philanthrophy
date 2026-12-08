"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useBag } from "./Bag";
import { Garment } from "./Garment";
import { PIECES, naira } from "@/lib/pieces";

export const DELIVERY = 2000;

export function BagView() {
  const { ids, remove, clear, ready } = useBag();
  const [round, setRound] = useState(false);
  const router = useRouter();
  const items = PIECES.filter((p) => ids.includes(p.id));
  const sub = items.reduce((s, p) => s + p.price, 0);
  const ru = round ? 500 : 0;
  if (!ready) return <p className="lead">Loading your bag…</p>;
  if (!items.length)
    return (
      <div className="stack" style={{ alignItems: "flex-start" }}>
        <p className="lead">Your bag is empty. The best pieces go fast.</p>
        <Link href="/store/shop" className="btn btn-y">Shop the drop</Link>
      </div>
    );
  const pay = () => {
    sessionStorage.setItem("xstore-order", JSON.stringify({ ids, round: ru, n: 1000 + Math.floor(Math.random() * 9000) }));
    clear();
    router.push("/store/confirmed");
  };
  return (
    <div className="grid-2" style={{ alignItems: "start" }}>
      <div>
        <p className="mono small muted-dark" style={{ margin: "0 0 8px" }}>Each piece is held for 15 minutes. After that it goes back on the rail.</p>
        {items.map((p) => (
          <div key={p.id} className="bag-line">
            <div className="thumb"><Garment shape={p.shape} color={p.color} width={52} hanger="#6a6a6a" /></div>
            <div className="stack" style={{ gap: 4 }}>
              <Link href={`/store/piece/${p.id}`} className="tile-name" style={{ textDecoration: "none" }}>{p.name}</Link>
              <span className="mono small muted-dark">{p.id} · {p.grade} · Size {p.size}</span>
              <button type="button" onClick={() => remove(p.id)} className="mono small" style={{ background: "none", border: 0, padding: 0, color: "#9a9a9a", textAlign: "left", cursor: "pointer", textDecoration: "underline" }}>Remove</button>
            </div>
            <span className="tile-price">{naira(p.price)}</span>
          </div>
        ))}
      </div>
      <div className="stack">
        <div className="bag-sum">
          <div className="line"><span>Subtotal</span><span>{naira(sub)}</span></div>
          <div className="line"><span>Delivery</span><span>{naira(DELIVERY)}</span></div>
          {round && <div className="line"><span>Round-up for x.org</span><span>{naira(ru)}</span></div>}
          <div className="line total"><span>Total</span><span>{naira(sub + DELIVERY + ru)}</span></div>
        </div>
        <label className="roundup">
          <input type="checkbox" checked={round} onChange={(e) => setRound(e.target.checked)} />
          <span><b>Round up for x.org</b> (optional): adds ₦500 to help fund a young builder.</span>
        </label>
        <button type="button" className="btn btn-y" onClick={pay}>Pay with Paystack</button>
        <span className="mono small muted-dark">Cards · Transfer · USSD · Concept preview: no payment is taken.</span>
      </div>
    </div>
  );
}

type Order = { ids: string[]; round: number; n: number };
const SAMPLE: Order = { ids: ["X-0412", "X-0877"], round: 500, n: 1042 };

export function ConfirmedView() {
  const [order, setOrder] = useState<Order | null>(null);
  useEffect(() => {
    try {
      const o = JSON.parse(sessionStorage.getItem("xstore-order") || "null");
      setOrder(o?.ids?.length ? o : SAMPLE);
    } catch {
      setOrder(SAMPLE);
    }
  }, []);
  const o = order ?? SAMPLE;
  const items = PIECES.filter((p) => o.ids.includes(p.id));
  const share = (v: number) => Math.round(v * 0.25);
  const powered = items.reduce((s, p) => s + share(p.price), 0) + o.round;
  const paid = items.reduce((s, p) => s + p.price, 0) + o.round;
  return (
    <div className="grid-2" style={{ alignItems: "start", visibility: order ? "visible" : "hidden" }}>
      <div className="stack" style={{ gap: 24 }}>
        <span className="mono small y">Payment confirmed · order #{o.n}</span>
        <h1 className="display d-xl">
          You got the best. <span className="y">For less.</span>
        </h1>
        <p className="lead" style={{ color: "#d9d9d9" }}>Order #{o.n} is confirmed. We&apos;ll send updates on WhatsApp.</p>
        <div className="card glass-dark">
          <b>Your order also did something else.</b>
          <p style={{ margin: 0, color: "#c9c9c9" }}>
            A share of every sale funds x.org: free tech training, mentors and paid placements for young Nigerians. This order powered{" "}
            <b className="y">{naira(powered)}</b>.
          </p>
          <Link href="/" className="btn btn-y btn-sm" style={{ alignSelf: "flex-start" }}>See what your order powered →</Link>
        </div>
        <div className="row" style={{ alignItems: "stretch" }}>
          <div className="share-card" aria-label="Share card preview">
            <span className="logo" style={{ fontSize: 20 }}>x<b style={{ background: "#0a0a0a", color: "#ffd400", fontSize: 14 }}>.store</b></span>
            <span className="display" style={{ fontSize: 34 }}>Quality, at its cheapest.</span>
            <span className="mono small">GOT IT FOR LESS</span>
          </div>
          <div className="stack" style={{ justifyContent: "flex-end" }}>
            <button type="button" className="btn btn-ow btn-sm">Share to status / stories</button>
            <Link href="/store/shop" className="btn btn-y btn-sm">Keep shopping</Link>
          </div>
        </div>
      </div>
      <div className="receipt" aria-label="Receipt">
        <div className="rl"><b>x.store RECEIPT</b><span>#{o.n}</span></div>
        <div className="dash" />
        {items.map((p) => (
          <div key={p.id}>
            <div className="rl"><span>{p.id} {p.name.split(",")[0].toUpperCase()}</span><span>{naira(p.price)}</span></div>
            <div className="rl sub"><span>↳ powers x.org (25%)</span><span>{naira(share(p.price))}</span></div>
          </div>
        ))}
        {o.round > 0 && (
          <div>
            <div className="rl"><span>ROUND-UP</span><span>{naira(o.round)}</span></div>
            <div className="rl sub"><span>↳ powers x.org (100%)</span><span>{naira(o.round)}</span></div>
          </div>
        )}
        <div className="dash" />
        <div className="rl"><span>PAID</span><span>{naira(paid)} + delivery</span></div>
        <div className="powered-box"><span>POWERED x.org</span><b>{naira(powered)}</b></div>
        <p className="sub" style={{ margin: "12px 0 0", lineHeight: 1.5 }}>
          Your local store keeps the rest to run (staff, rent, power). 25–30% of every sale is split to x.org at payment.
        </p>
      </div>
    </div>
  );
}
