"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const subject = encodeURIComponent(`212°F enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`);
    setStatus("Your email app is opening with your enquiry ready to send.");
    window.location.href = `mailto:info@212franchise.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="detail-contact-form" onSubmit={onSubmit}>
      <label>Name<input name="name" autoComplete="name" required /></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button type="submit">Continue in email</button>
      <p className="form-note">Your email app will open with this message. Please send it there to complete your enquiry.</p>
      <p className="form-status" role="status">{status}</p>
    </form>
  );
}
