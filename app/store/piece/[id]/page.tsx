import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AddToBag, FlipTag } from "@/components/PieceActions";
import { Tile } from "@/components/Tile";
import { PIECES, getPiece, naira, savePct } from "@/lib/pieces";

export function generateStaticParams() {
  return PIECES.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = getPiece((await params).id);
  return { title: p ? p.name : "Piece" };
}

export default async function PiecePage({ params }: { params: Promise<{ id: string }> }) {
  const p = getPiece((await params).id);
  if (!p) notFound();
  const more = PIECES.filter((x) => x.rail === p.rail && x.id !== p.id).concat(PIECES.filter((x) => x.rail !== p.rail)).slice(0, 4);
  return (
    <>
      <section className="section" aria-labelledby="pc-h" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <nav className="mono small muted-dark" aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
            <Link href="/store/shop">Shop</Link> / <Link href={`/store/shop?rail=${p.rail}`}>{p.rail}</Link> / {p.id}
          </nav>
          <div className="piece">
            <div className="piece-media">
              <FlipTag p={p} />
            </div>
            <div className="stack" style={{ gap: 22 }}>
              <span className="mono small y">{p.id} · {p.rail.toUpperCase()} RAIL</span>
              <h1 id="pc-h" className="display d-l">{p.name}</h1>
              <div className="price-row">
                <span className="price-big">{naira(p.price)}</span>
                <s className="mono muted-dark">Retail ~{naira(p.retail)}</s>
                <span className="badge badge-y">SAVE ~{savePct(p)}%</span>
              </div>
              <p className="lead" style={{ color: "#e6e6e6" }}>
                <b>Condition: {p.grade}.</b> {p.note}
              </p>
              <div className="badges">
                <span className="badge">CHECKED 12/12</span>
                <span className="badge">1 OF 1</span>
                <span className="badge">{p.grade.toUpperCase()}</span>
              </div>
              <AddToBag id={p.id} />
              <dl className="spec">
                <dt>Size</dt><dd>{p.size}</dd>
                <dt>Measurements</dt><dd>{p.measure}</dd>
                <dt>Fabric</dt><dd>{p.fabric}</dd>
                <dt>Label</dt><dd>Shown on the tag in store</dd>
                <dt>Delivery</dt><dd>Same day in [city] for orders before 2pm.</dd>
                <dt>Returns</dt><dd>7 days if it doesn&apos;t fit.</dd>
              </dl>
              <p className="mono small muted-dark" style={{ margin: 0 }}>Retail price is an estimate for the same item new.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="more-h">
        <div className="wrap">
          <h2 id="more-h" className="display d-m">Also on the rail</h2>
          <div className="shop-grid mt">{more.map((x) => <Tile key={x.id} p={x} />)}</div>
        </div>
      </section>
    </>
  );
}
