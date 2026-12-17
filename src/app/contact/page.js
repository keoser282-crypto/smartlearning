import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact SmartLearn",
  description: "Get in touch with the SmartLearn team with questions about courses and learning paths.",
};

export default function ContactPage() {
  return (
    <section className="section page-section">
      <div className="page-heading"><span className="eyebrow">WE’RE HERE TO HELP</span><h1>Let’s talk learning</h1><p>Have a question or need a little guidance? We would love to hear from you.</p></div>
      <div className="contact-layout">
        <div className="contact-info">
          <span className="eyebrow">CONTACT DETAILS</span><h2>Get in touch</h2>
          <p>Reach out and we will be glad to point you in the right direction.</p>
          <a className="contact-method" href="mailto:keoser282@gmail.com"><span><Mail size={20} /></span><span><small>Email us</small><strong>keoser282@gmail.com</strong></span></a>
          <a className="contact-method" href="tel:+85512345678"><span><Phone size={20} /></span><span><small>Call us</small><strong>+855 12 345 678</strong></span></a>
          <div className="contact-method"><span><MapPin size={20} /></span><span><small>Find us</small><strong>Cambodia</strong></span></div>
          <div className="contact-note"><strong>A quick note</strong><p>This is a front-end demo. Messages are validated in your browser and are not sent or stored.</p></div>
        </div>
        <div className="contact-form-panel"><h2>Send us a message</h2><p>Fields marked required need to be completed.</p><ContactForm /></div>
      </div>
    </section>
  );
}
