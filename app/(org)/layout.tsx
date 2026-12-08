import { OrgNav, OrgFooter } from "@/components/OrgChrome";

export default function OrgLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <OrgNav />
      <main id="main">{children}</main>
      <OrgFooter />
    </>
  );
}
