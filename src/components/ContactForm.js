"use client";

import { useState } from "react";

const WEB3FORMS_ACCESS_KEY = "d2271114-ee8d-457d-af55-cd9a64065156";

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);

    setSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (response.ok && data.success) {
        window.alert("Success! Your message has been sent.");
        form.reset();
      } else {
        window.alert(`Error: ${data.message || "Unable to send your message."}`);
      }
    } catch {
      window.alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }

  }

  return (
    <form className="contact-form" id="form" onSubmit={handleSubmit}>
      <label htmlFor="name">Full name</label><input id="name" type="text" name="name" required autoComplete="name" placeholder="Your name" />
      <label htmlFor="email">Email address</label><input id="email" type="email" name="email" required autoComplete="email" placeholder="you@example.com" />
      <label htmlFor="subject">Subject</label><input id="subject" type="text" name="subject" required placeholder="What can we help with?" />
      <label htmlFor="message">Message</label><textarea id="message" name="message" rows="5" required placeholder="Write your message..." />
      <button className="button button-primary" type="submit" disabled={submitting}>
        {submitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
