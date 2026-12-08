import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="section">
      <div className="wrap stack" style={{ alignItems: "flex-start" }}>
        <h1 className="display d-xl">Gone. <span className="hl">Like a 1 of 1.</span></h1>
        <p className="lead">That page isn&apos;t here.</p>
        <div className="row">
          <Link href="/" className="btn btn-y">x.org home</Link>
          <Link href="/store" className="btn btn-o">x.store</Link>
        </div>
      </div>
    </main>
  );
}
