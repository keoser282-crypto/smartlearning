import Link from "next/link";
import { ArrowUpRight, GraduationCap, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { categories } from "@/data/courses";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-about">
          <Link className="footer-brand" href="/"><span className="footer-logo-icon"><GraduationCap size={24} /></span><span>SmartLearn</span></Link>
          <p>Learn new skills. Build your future. Discover practical courses for the curious and ambitious.</p>
          <div className="social-links" aria-label="Social media">
            <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={18} /></a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
            <a href="https://www.youtube.com/" aria-label="YouTube" target="_blank" rel="noreferrer"><Youtube size={18} /></a>
          </div>
        </div>
        <div className="footer-column"><h3>Explore</h3><Link href="/">Home</Link><Link href="/courses">All courses</Link><Link href="/categories">Categories</Link><Link href="/instructors">Instructors</Link></div>
        <div className="footer-column"><h3>Popular topics</h3>{categories.slice(0, 4).map(category => <Link key={category} href={`/courses?category=${encodeURIComponent(category)}`}>{category}</Link>)}<Link className="footer-all-link" href="/categories">View all topics <ArrowUpRight size={14} /></Link></div>
        <div className="footer-column footer-contact"><h3>Get in touch</h3><a href="mailto:keoser282@gmail.com"><Mail size={16} />keoser282@gmail.com</a><a href="tel:+85512345678"><Phone size={16} />+855 12 345 678</a><span><MapPin size={16} />Cambodia</span><Link href="/contact">Contact us <ArrowUpRight size={14} /></Link></div>
      </div>
      <div className="copyright"><span>© {new Date().getFullYear()} SmartLearn. All rights reserved.</span><span>Made for curious minds.</span></div>
    </footer>
  );
}
