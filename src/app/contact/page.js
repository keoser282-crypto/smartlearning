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
          <a className="contact-method" href="tel:0716052026"><span><Phone size={20} /></span><span><small>Call us</small><strong>0716052026</strong></span></a>
          <div className="contact-method"><span><MapPin size={20} /></span><span><small>Find us</small><strong>UR Cafe Wat Bo, Cambodia</strong></span></div>
          <div className="contact-note"><strong>A quick note</strong><p>Your message is sent to our inbox through Web3Forms. We will reply to the email address you provide.</p></div>
        </div>
        <div className="contact-form-panel"><h2>Send us a message</h2><p>Fields marked required need to be completed.</p><ContactForm /></div>
      </div>
      <div className="contact-map-section">
        <div><span className="eyebrow">FIND US</span><h2>Our location</h2><p>Visit us at UR Cafe Wat Bo in Cambodia.</p></div>
        <iframe
          title="Map showing UR Cafe Wat Bo"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15527.683847496235!2d103.8415093554199!3d13.355190600000011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3110170028076fed%3A0xdbd5c48e43efdd1e!2sUR%20Cafe%E2%80%8B%20Wat%20Bo!5e0!3m2!1sen!2skh!4v1797488307104!5m2!1sen!2skh"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
  );
}
