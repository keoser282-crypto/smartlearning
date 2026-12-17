import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Heart, Lightbulb, Target, Users } from "lucide-react";

export const metadata = {
  title: "About SmartLearn | Learning for Everyone",
  description: "Learn about SmartLearn's mission to make practical, flexible learning easier to explore.",
};

const values = [
  { icon: Heart, title: "Learner first", text: "Make every step feel supportive, useful, and welcoming." },
  { icon: Lightbulb, title: "Stay curious", text: "Encourage exploration and a lifelong love of learning." },
  { icon: Compass, title: "Learn by doing", text: "Connect useful ideas with practical experiences." },
  { icon: Users, title: "Grow together", text: "Celebrate different perspectives and shared progress." },
];

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-copy"><span className="eyebrow">ABOUT SMARTLEARN</span><h1>Learning should open doors for everyone.</h1><p>We make it easier to find useful courses, learn from people with experience, and take your next step with confidence.</p><Link className="button button-primary" href="/courses">Explore courses <ArrowRight size={17} /></Link></div>
        <Image src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1100" alt="Students sharing ideas while studying together" width={1100} height={780} priority />
      </section>
      <section className="section">
        <div className="about-story-grid">
          <div><span className="eyebrow">OUR STORY</span><h2>A small idea with a big purpose.</h2><p>Finding the right place to begin can be the hardest part of learning something new. SmartLearn brings inspiring subjects, practical courses, and approachable instructors together so that first step feels simpler.</p><p>We believe learning is not limited to a classroom or a certain stage of life. It can happen wherever curiosity takes you.</p></div>
          <div className="about-purpose-card"><span><Target size={25} /></span><h3>Why we started</h3><p>To make discovering a new skill feel welcoming, flexible, and possible for more people.</p></div>
        </div>
      </section>
      <section className="mission-vision">
        <article><span className="mission-icon"><Target size={22} /></span><span className="eyebrow">OUR MISSION</span><h2>Make learning easier to explore.</h2><p>We connect learners with clear, practical courses and expert guidance, so they can build skills at their own pace.</p></article>
        <article><span className="mission-icon"><Compass size={22} /></span><span className="eyebrow">OUR VISION</span><h2>A future shaped by curiosity.</h2><p>We imagine a world where everyone has the confidence and opportunity to keep learning throughout life.</p></article>
      </section>
      <section className="section">
        <div className="section-heading section-heading-centered"><div><span className="eyebrow">WHAT GUIDES US</span><h2>Our values</h2><p>Small principles that shape every learning experience.</p></div></div>
        <div className="benefit-grid values-grid">{values.map(({ icon: Icon, title, text }) => <article className="benefit-card" key={title}><span className="benefit-icon"><Icon size={23} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="stats-strip about-stats">
        <div><strong>5,000<span>+</span></strong><p>Learners exploring</p></div><div><strong>100<span>+</span></strong><p>Courses to discover</p></div><div><strong>50<span>+</span></strong><p>Experienced instructors</p></div><div><strong>10</strong><p>Learning categories</p></div>
      </section>
      <section className="section about-goals">
        <div className="about-goals-image"><Image src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000" alt="Learner working on a laptop" width={1000} height={700} /></div>
        <div><span className="eyebrow">WHERE WE’RE GOING</span><h2>Learning that moves you forward.</h2><p>Our goal is to keep making learning more approachable, practical, and encouraging.</p><ul className="learning-list"><li><BookOpen size={18} />Offer useful learning paths for different goals.</li><li><Users size={18} />Celebrate instructors and learner communities.</li><li><Lightbulb size={18} />Make room for curiosity, creativity, and growth.</li></ul><Link className="text-link" href="/contact">Say hello <ArrowRight size={17} /></Link></div>
      </section>
    </>
  );
}
