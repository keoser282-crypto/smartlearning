"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Full name</label><input id="name" name="name" required autoComplete="name" placeholder="Your name" />
      <label htmlFor="email">Email address</label><input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
      <label htmlFor="subject">Subject</label><input id="subject" name="subject" required placeholder="What can we help with?" />
      <label htmlFor="message">Message</label><textarea id="message" name="message" rows="5" required placeholder="Write your message..." />
      <button className="button button-primary" type="submit">Send message</button>
      {submitted && <p className="success-message" role="status">Thanks for reaching out! This demo form does not send or store messages.</p>}
    </form>
  );
}
