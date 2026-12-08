import type { Metadata } from "next";
import { BagView } from "@/components/BagView";

export const metadata: Metadata = { title: "Your bag" };

export default function BagPage() {
  return (
    <section className="section" aria-labelledby="b-h" style={{ minHeight: "60vh" }}>
      <div className="wrap">
        <h1 id="b-h" className="display d-l" style={{ marginBottom: 32 }}>Your bag</h1>
        <BagView />
      </div>
    </section>
  );
}
