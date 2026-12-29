"use client";
import { useState, type FormEvent } from "react";
import { contact } from "@/data/site";
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const links: [string, string][] = [
  ["WhatsApp me", contact.whatsapp && `https://wa.me/${contact.whatsapp}`],
  ["Email me", contact.email && `mailto:${contact.email}`],
  ["LinkedIn", contact.linkedin], ["GitHub", contact.github],
];
export default function Contact() {
  const [note, setNote] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    if (["name", "message"].some((k) => !String(data.get(k)).trim())) return setNote("Enter your name and a message.");
    if (!endpoint) {
      if (!contact.email) return setNote("The form is not connected yet. Please try again later.");
      location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Project enquiry from " + data.get("name"))}&body=${encodeURIComponent(data.get("message") + "\n\nReply to: " + data.get("email"))}`;
      return setNote("Your email app should open with the message.");
    }
    setNote("Sending…");
    try {
      const r = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      form.reset(); setNote("Message sent.");
    } catch { setNote("Message not sent. Please try again."); }
  }
  return (
    <section id="contact">
      <h2>Have an idea?<br />Let’s build it.</h2>
      <p className="max-w-xl text-muted">Have a business, creative project, or innovative idea? Let’s work together and turn it into something meaningful.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {links.map(([label, href]) => href ? <a key={label} className="btn" href={href} target="_blank" rel="noreferrer">{label}</a> : <span key={label} className="btn text-muted">{label} (not added yet)</span>)}
      </div>
      <form onSubmit={send} className="mt-10 grid max-w-xl gap-4">
        <input className="field" name="name" aria-label="Name" placeholder="Name" required />
        <input className="field" name="email" type="email" aria-label="Email" placeholder="Email" required />
        <textarea className="field" name="message" aria-label="Message" placeholder="Tell me about your idea" rows={4} required />
        <button className="btn btn-main justify-self-start">Send message</button>
        <p role="status" className="text-sm text-muted">{note}</p>
      </form>
    </section>
  );
}
