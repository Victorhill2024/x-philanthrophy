"use client";
import { useState, type ReactNode } from "react";

/** Preview-only form: never sends or stores anything. */
export function PreviewForm({ children, submit, done, className = "", tone = "light", button = "btn-y" }: { children: ReactNode; submit: string; done: string; className?: string; tone?: "light" | "dark"; button?: "btn-y" | "btn-k" }) {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className={`form-done form-done-${tone}`} role="status">
        <b>Thanks.</b> {done}
        <span className="mono small">CONCEPT PREVIEW · NOTHING WAS SENT OR STORED</span>
      </div>
    );
  return (
    <form
      className={"pform " + className}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {children}
      <button className={"btn " + button} type="submit">{submit}</button>
      <span className="mono small muted">Preview only: this form doesn&apos;t send anything yet.</span>
    </form>
  );
}

export function Field({ label, name, type = "text", placeholder, as, options }: { label: string; name: string; type?: string; placeholder?: string; as?: "textarea" | "select"; options?: string[] }) {
  return (
    <label className="field">
      <span>{label}</span>
      {as === "textarea" ? (
        <textarea name={name} rows={3} placeholder={placeholder} />
      ) : as === "select" ? (
        <select name={name} defaultValue="">
          <option value="" disabled>Choose one</option>
          {options?.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input name={name} type={type} placeholder={placeholder} />
      )}
    </label>
  );
}
