"use client";
import { useEffect, useState, type FormEvent } from "react";
import { email } from "@/data";
import { validate } from "@/message";
export function ContactForm() {
  const [direct, setDirect] = useState(false),
    [pending, busy] = useState(false),
    [status, say] = useState(""),
    [draft, setDraft] = useState("");
  useEffect(() => {
    fetch("/api/contact/status", { cache: "no-store" })
      .then((r) => r.json())
      .then((v) => setDirect(v.enabled === true))
      .catch(() => {});
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      data = Object.fromEntries(new FormData(form)),
      v = validate(data);
    if (v.error) {
      say(v.error);
      return;
    }
    const url =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent("Portfolio inquiry from " + v.name) +
      "&body=" +
      encodeURIComponent(v.message + "\n\nReply to " + v.email);
    setDraft(url);
    if (!direct) {
      say(
        "Send the draft in your email app. If it did not open, email " +
          email +
          " directly.",
      );
      location.href = url;
      return;
    }
    busy(true);
    say("Sending…");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await r.json();
      say(result.message);
      if (r.ok) {
        form.reset();
        setDraft("");
      }
    } catch {
      say("Delivery could not be confirmed. Try again or open an email draft.");
    } finally {
      busy(false);
    }
  }
  return (
    <form
      onSubmit={submit}
      onChange={() => {
        say("");
        setDraft("");
      }}
    >
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label>
        Email address
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Message
        <textarea name="message" required rows={4} maxLength={3000} />
      </label>
      <input hidden name="website" tabIndex={-1} autoComplete="off" />
      {!direct && (
        <p className="hint">
          This opens a draft in your email app for you to review and send.
        </p>
      )}
      <button className="btn primary" disabled={pending}>
        {pending ? "Sending…" : direct ? "Send message" : "Open email draft"}
      </button>
      <p role="status">{status}</p>
      {draft && (
        <a className="link" href={draft}>
          Open draft in email app
        </a>
      )}
    </form>
  );
}
