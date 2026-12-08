import type { Metadata } from "next";
import { BagProvider } from "@/components/Bag";
import { StoreFooter, StoreNav } from "@/components/StoreChrome";

export const metadata: Metadata = {
  title: { default: "x.store: Quality, at its cheapest (concept preview)", template: "%s · x.store (concept preview)" },
  description: "Hand-picked pieces from top labels, each checked on 12 points. Concept preview, working name.",
};

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <BagProvider>
      <div className="store">
        <StoreNav />
        <main id="main">{children}</main>
        <StoreFooter />
      </div>
    </BagProvider>
  );
}
