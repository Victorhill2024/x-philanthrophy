"use client";
import Link from "next/link";
import { useState } from "react";
import { useBag } from "./Bag";
import { Garment } from "./Garment";
import type { Piece } from "@/lib/pieces";

const CHECKS = ["Fabric", "Seams", "Zips", "Buttons", "Stains", "Smell", "Colour", "Fit", "Measurements", "Label", "Wash + steam", "Final look"];

export function FlipTag({ p }: { p: Piece }) {
  const [flip, setFlip] = useState(false);
  return (
    <div className="stack" style={{ alignItems: "center", gap: 16, width: "100%" }}>
      <div className={"flip" + (flip ? " is-flipped" : "")} style={{ width: "min(320px, 100%)" }}>
        <div className="flip-inner">
          <div className="flip-face" style={{ display: "grid", placeItems: "center" }}>
            <Garment shape={p.shape} color={p.color} width={300} hanger="#6a6a6a" />
          </div>
          <div className="flip-face flip-back">
            <ul className="checklist" aria-label="12-point quality check">
              {CHECKS.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <button type="button" className="btn btn-ow btn-sm" onClick={() => setFlip((f) => !f)} aria-pressed={flip}>
        {flip ? "See the piece" : "Flip the tag: see the 12/12 check"}
      </button>
    </div>
  );
}

export function AddToBag({ id }: { id: string }) {
  const { ids, add, ready } = useBag();
  const inBag = ids.includes(id);
  if (ready && inBag)
    return (
      <div className="stack" style={{ gap: 10 }}>
        <span className="badge badge-y" style={{ alignSelf: "flex-start" }}>IN YOUR BAG · HELD FOR 15 MIN</span>
        <Link href="/store/bag" className="btn btn-y">Go to bag →</Link>
      </div>
    );
  return (
    <button type="button" className="btn btn-y" onClick={() => add(id)} style={{ alignSelf: "flex-start" }}>
      Add to bag
    </button>
  );
}
