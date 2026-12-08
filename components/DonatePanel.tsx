"use client";
import { useState } from "react";

const AMOUNTS = [
  { v: 5000, l: "a week of data for one builder", gift: "keeps one builder online for a week of classes." },
  { v: 50000, l: "half a month of a placement stipend", gift: "pays half a month of a builder's placement stipend." },
  { v: 450000, l: "one whole builder, start to finish (est.)", gift: "takes one builder all the way: training, mentor, data and a paid placement." },
];

export function DonatePanel() {
  const [pick, setPick] = useState(2);
  const [monthly, setMonthly] = useState(false);
  const [done, setDone] = useState(false);
  const a = AMOUNTS[pick];
  const amt = "₦" + a.v.toLocaleString("en-NG");
  return (
    <div className="glass card" style={{ background: "rgba(255,255,255,0.6)", gap: 20 }}>
      <h2 className="h3">Sponsor a builder</h2>
      <div className="amounts" role="group" aria-label="Amount">
        {AMOUNTS.map((x, i) => (
          <button key={x.v} type="button" className="amount" aria-pressed={pick === i} onClick={() => setPick(i)}>
            <b>₦{x.v.toLocaleString("en-NG")}</b>
            <span>{x.l}</span>
          </button>
        ))}
      </div>
      <label className="toggle">
        <input type="checkbox" checked={monthly} onChange={(e) => setMonthly(e.target.checked)} />
        Make it monthly
      </label>
      <div style={{ borderTop: "3px solid #0a0a0a", paddingTop: 16 }} aria-live="polite">
        <span className="mono small">Your gift{monthly ? ", every month," : ""}</span>
        <p className="h3" style={{ marginTop: 6 }}>{a.gift.charAt(0).toUpperCase() + a.gift.slice(1)}</p>
      </div>
      {done ? (
        <div className="form-done form-done-light" role="status">
          <b>Thank you.</b> In the live site this opens Paystack checkout.
          <span className="mono small">CONCEPT PREVIEW · NO PAYMENT TAKEN</span>
        </div>
      ) : (
        <button type="button" className="btn btn-k" onClick={() => setDone(true)}>
          Donate {amt}
          {monthly ? " / month" : ""} with Paystack
        </button>
      )}
      <span className="mono small">Receipt for every gift · shown on the public ledger</span>
    </div>
  );
}
