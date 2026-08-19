"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { contactCopy, site } from "@/content/site";
import EmailLink from "./EmailLink";

const topics = contactCopy.topics;

export default function ContactForm({
  preset,
  inverted = false,
}: {
  preset?: string;
  inverted?: boolean;
}) {
  const params = useSearchParams();
  const initial = useMemo(() => {
    const fromQuery = params.get("topic") || preset || "other";
    return topics.some((t) => t.value === fromQuery) ? fromQuery : "other";
  }, [params, preset]);

  const [topic, setTopic] = useState(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");

  useEffect(() => {
    setTopic(initial);
  }, [initial]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("company") || "").trim()) {
      setStatus("ok");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          topic: data.get("topic"),
          newsletter: data.get("newsletter") === "on",
        }),
      });
      if (!res.ok) throw new Error("send");
      setStatus("ok");
      form.reset();
      setTopic(initial);
    } catch {
      setStatus("err");
    }
  }

  return (
    <div className="contact-grid" id="contact">
      <div>
        <p className={`kicker ${inverted ? "" : "kicker-navy"}`}>{contactCopy.kicker}</p>
        <h2>{contactCopy.title}</h2>
        <p style={{ marginTop: 16 }}>{contactCopy.body}</p>
        <p style={{ marginTop: 20 }}>
          <EmailLink />
        </p>
      </div>
      <form className="form" onSubmit={onSubmit} noValidate>
        <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" />
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="topic">I am writing about</label>
          <select id="topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" required />
        </div>
        <label className="consent">
          <input type="checkbox" name="newsletter" />
          <span>{contactCopy.newsletter}</span>
        </label>
        <button className={`btn ${inverted ? "btn-on-orange" : "btn-primary"}`} type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {status === "ok" && <p className="form-status ok">{contactCopy.success}</p>}
        {status === "err" && (
          <p className="form-status err">
            {contactCopy.error} {site.emailUser}@{site.emailDomain}
          </p>
        )}
      </form>
    </div>
  );
}
