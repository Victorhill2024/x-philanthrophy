import Link from "next/link";
import type { Metadata } from "next";
import { Tile } from "@/components/Tile";
import { PIECES, RAILS, type Rail } from "@/lib/pieces";

export const metadata: Metadata = { title: "Shop" };

export default async function Shop({ searchParams }: { searchParams: Promise<{ rail?: string }> }) {
  const { rail } = await searchParams;
  const active = RAILS.find((r) => r.toLowerCase() === (rail ?? "").toLowerCase()) as Rail | undefined;
  const list = active ? PIECES.filter((p) => p.rail === active) : PIECES;
  return (
    <section className="section" aria-labelledby="s-h">
      <div className="wrap">
        <span className="mono eyebrow">Friday drop 01 · {list.length} pieces</span>
        <h1 id="s-h" className="display d-l">{active ? `The ${active} rail.` : <>The whole <span className="y">rail.</span></>}</h1>
        <nav className="rails-nav mt" aria-label="Rails">
          <Link href="/store/shop" aria-current={!active ? "true" : undefined}>All</Link>
          {RAILS.map((r) => (
            <Link key={r} href={`/store/shop?rail=${r}`} aria-current={active === r ? "true" : undefined}>{r}</Link>
          ))}
        </nav>
        {list.length ? (
          <div className="shop-grid mt">{list.map((p) => <Tile key={p.id} p={p} />)}</div>
        ) : (
          <p className="lead mt">This rail is empty until Friday. New pieces land at 6pm.</p>
        )}
      </div>
    </section>
  );
}
