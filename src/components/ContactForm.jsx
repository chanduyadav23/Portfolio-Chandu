import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/mvzpazzn", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form)
      });
      if (!response.ok) throw new Error("Message could not be sent");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return <section className="section-shell contact-section" id="contact">
    <div className="section-label"><span>08</span><span>CONTACT</span></div>
    <div className="contact-layout">
      <Reveal className="contact-intro">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
        <h2>Let’s talk<br /><span>about it.</span></h2>
        <p>Have a role, project or question? Send a note and I’ll get back to you.</p>
        <a className="text-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={15} /></a>
      </Reveal>
      <Reveal className="contact-form-wrap" delay={0.1}>
        <form className="contact-form" onSubmit={submit}>
          <label className="contact-field">Your name
            <input name="name" type="text" autoComplete="name" required value={form.name} onChange={update("name")} placeholder="Name" />
          </label>
          <label className="contact-field">Email address
            <input name="email" type="email" autoComplete="email" required value={form.email} onChange={update("email")} placeholder="you@example.com" />
          </label>
          <label className="contact-field">Message
            <textarea name="message" rows="4" required value={form.message} onChange={update("message")} placeholder="Tell me a little about what you have in mind." />
          </label>
          <button className="contact-submit" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : status === "sent" ? "Message sent" : "Send message"}
            <Send size={16} />
          </button>
          <p className={`form-feedback ${status}`} role="status" aria-live="polite">
            {status === "sent" ? "Thanks — your message has been sent." : status === "error" ? "The message could not be sent. Please email me directly." : ""}
          </p>
        </form>
      </Reveal>
    </div>
  </section>;
}
