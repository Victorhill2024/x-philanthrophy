import type { Metadata } from "next";

export const metadata: Metadata = { title: "The ledger" };

const ROWS = [
  ["14:02", "x.store", "Order #0412 · Lagos", "₦1,125", "Builders' Fund"],
  ["13:47", "Partner", "[Co.] co-funded stipend", "₦50,000", "Cohort 01"],
  ["13:47", "Round-up", "Checkout gift", "₦500", "Builders' Fund"],
  ["12:58", "x.store", "Order #0233 · Lagos", "₦3,600", "Builders' Fund"],
  ["12:31", "Sponsor", "One-off gift", "₦25,000", "Cohort 01"],
  ["11:54", "Sponsor", "Monthly gift", "₦50,000", "Cohort 01"],
  ["11:20", "x.store", "Order #0059 · Lagos", "₦875", "Builders' Fund"],
];

export default function Ledger() {
  return (
    <>
      <section className="section dark grain" aria-labelledby="l-h">
        <div className="wrap">
          <span className="mono eyebrow">The ledger · live</span>
          <h1 id="l-h" className="display d-xl">
            Every naira, <span className="y">in public.</span>
          </h1>
          <p className="lead mt" style={{ color: "#c9c9c9" }}>Where the money comes from, where it goes, live.</p>

          <h2 className="mono mt" style={{ color: "#9a9a9a" }}>Targets for year one</h2>
          <div className="stats" style={{ marginTop: 16 }}>
            <div className="stat"><b>₦[…]</b><span>raised for builders</span></div>
            <div className="stat"><b>[20]</b><span>builders funded</span></div>
            <div className="stat"><b>[80]%</b><span>placed in paid work</span></div>
            <div className="stat"><b>≥80%</b><span>Mission Share</span></div>
          </div>

          <div className="grid-2 mt" style={{ alignItems: "start" }}>
            <div>
              <div className="row" style={{ justifyContent: "space-between", marginBottom: 10 }}>
                <h2 className="h3">Money in</h2>
                <span className="mono small muted-dark">Example rows</span>
              </div>
              <div className="table-scroll">
                <table className="ledger">
                  <caption className="sr-only">Example incoming money by source</caption>
                  <thead>
                    <tr><th scope="col">Time</th><th scope="col">Source</th><th scope="col">Detail</th><th scope="col" style={{ textAlign: "right" }}>Amount</th><th scope="col">To</th></tr>
                  </thead>
                  <tbody>
                    {ROWS.map((r, i) => (
                      <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="stack">
              <h2 className="h3">Money out · Cohort 01 fund</h2>
              <div className="grid-2" style={{ gap: 10 }}>
                {["Training", "Stipends", "Data + devices", "Running costs"].map((k) => (
                  <div key={k} style={{ background: "#161616", padding: 16 }} className="stack">
                    <span className="mono small muted-dark">{k}</span>
                    <b className="mono" style={{ fontSize: 22 }}>₦[…]</b>
                  </div>
                ))}
              </div>
              <div style={{ background: "#ffd400", color: "#0a0a0a", padding: 16 }} className="row">
                <span className="mono small">Balance</span>
                <b className="mono" style={{ fontSize: 22, marginLeft: "auto" }}>₦[…]</b>
              </div>
              <h2 className="h3 mt">Where store money comes from</h2>
              <p style={{ margin: 0, color: "#c9c9c9" }}>
                Every x.store sale splits at payment: <b style={{ color: "#fff" }}>25%</b> to x.org in a store&apos;s first 6 months, then <b style={{ color: "#fff" }}>30%</b>. The rest pays the local operator to run the store.
              </p>
            </div>
          </div>
          <p className="mono small muted-dark mt" style={{ maxWidth: 760, lineHeight: 1.7 }}>
            Before launch this page shows targets and example rows. From the first sale it fills automatically from the payment system, never by hand. Builder names appear only with consent. Audited accounts are published every year.
          </p>
        </div>
      </section>
    </>
  );
}
