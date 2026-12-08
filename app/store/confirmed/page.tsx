import type { Metadata } from "next";
import { ConfirmedView } from "@/components/BagView";

export const metadata: Metadata = { title: "Order confirmed" };

export default function Confirmed() {
  return (
    <section className="section" aria-label="Order confirmed">
      <div className="wrap">
        <ConfirmedView />
      </div>
    </section>
  );
}
