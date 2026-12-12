import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Check, Copy, Mail } from "lucide-react";
import { email, profiles, services } from "../data/services";

export default function Contact() {
  const [params] = useSearchParams();
  const topics = [...services.map((s) => s.title), "Research collaboration"];
  const topic = params.get("topic") || "";
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [copyStatus, setCopyStatus] = useState("");
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), []);
  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const controller = new AbortController();
    pending.current = controller;
    setStatus("sending");
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const result = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!result.ok) throw new Error("Form submission failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
      pending.current = null;
    }
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Select the email address to copy it.");
    }
  }
  return (
    <section className="contact-page inner-hero">
      <div className="wrap detail-grid">
        <div>
          <p className="kicker">
            <i /> Contact
          </p>
          <h1>
            Get in <span className="hero-accent">touch.</span>
          </h1>
          <p className="lead">
            What are you trying to plan? Tell me about the decision, what makes
            it difficult and any deadline you have.
          </p>
          <div className="contact-details">
            <div className="email-row">
              <Mail size={18} />
              <a href={"mailto:" + email}>{email}</a>
              <button
                type="button"
                className="copy"
                aria-label="Copy email address"
                onClick={copyEmail}
              >
                <Copy size={16} />
              </button>
            </div>
            <div className="copy-status" role="status">
              {copyStatus}
            </div>
            <a className="text-link" href={profiles.linkedin}>
              Connect on LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="form-panel">
          {status === "sent" ? (
            <div className="success" role="status">
              <Check size={30} />
              <h2>Message sent.</h2>
              <p>Thank you for getting in touch.</p>
              <button
                className="button primary"
                onClick={() => setStatus("idle")}
              >
                Write another message <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <form
              method="post"
              action="https://formspree.io/f/maqwakkg"
              onSubmit={send}
              aria-busy={status === "sending"}
            >
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                autoComplete="name"
                name="name"
                required
                maxLength={150}
              />
              <label htmlFor="contact-email">Email address</label>
              <input
                type="email"
                autoComplete="email"
                id="contact-email"
                name="email"
                required
                maxLength={254}
              />
              <label htmlFor="contact-topic">
                Topic <small>(optional)</small>
              </label>
              <select
                name="topic"
                id="contact-topic"
                defaultValue={topics.includes(topic) ? topic : ""}
              >
                <option value="">Choose a topic</option>
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                maxLength={8000}
              />
              {status === "error" && (
                <p className="form-error" role="alert">
                  Your message couldn’t be confirmed. Try again or{" "}
                  <a href={"mailto:" + email}>email me directly</a>.
                </p>
              )}
              <button
                className="button primary"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send message"}{" "}
                <ArrowUpRight size={17} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
