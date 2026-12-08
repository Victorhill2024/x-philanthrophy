import Link from "next/link";
import { Garment } from "./Garment";
import { naira, type Piece } from "@/lib/pieces";

export function Tile({ p }: { p: Piece }) {
  return (
    <Link href={`/store/piece/${p.id}`} className="tile">
      <div className="tile-media">
        <span className="chip">{p.grade.toUpperCase()}</span>
        <Garment shape={p.shape} color={p.color} width={130} hanger="#6a6a6a" />
      </div>
      <div className="tile-row">
        <span className="tile-name">{p.name}</span>
        <span className="tile-price">{naira(p.price)}</span>
      </div>
      <span className="mono small muted-dark">
        {p.id} · Size {p.size} · <s>~{naira(p.retail)}</s>
      </span>
    </Link>
  );
}
