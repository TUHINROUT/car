"use client";
import { useState } from "react";

export default function EnquiryForm({ subject = "", compact = false }) {
  const [state, setState] = useState({ status: "idle", msg: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ status: "sending", msg: "" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      setState({ status: "ok", msg: "Thanks! We'll get back to you shortly." });
      form.reset();
    } catch (err) {
      setState({ status: "err", msg: err.message });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="phone">Phone</label>
        <input id="phone" name="phone" required placeholder="04xx xxx xxx" />
      </div>
      {!compact && (
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" />
        </div>
      )}
      <div>
        <label htmlFor="subject">Enquiring about</label>
        <input id="subject" name="subject" defaultValue={subject} placeholder="e.g. 2012 Ranger headlight" />
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" placeholder="Tell us what you need (make, model, year, part)..." />
      </div>
      <button className="btn btn-red btn-block" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending..." : "Send enquiry"}
      </button>
      {state.msg && <div className={"form-msg " + (state.status === "ok" ? "ok" : "err")}>{state.msg}</div>}
    </form>
  );
}
