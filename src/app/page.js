import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Award, BookOpen, Brain, BriefcaseBusiness, CheckCircle2,
  Code2, Database, GraduationCap, Laptop, Palette, Play, Search,
  ShieldCheck, Smartphone, Sparkles, Star, Users, Video,
} from "lucide-react";
import CourseCard from "@/components/CourseCard";
import { categories, courses } from "@/data/courses";

export const metadata = {
  title: "SmartLearn | Learn New Skills. Build Your Future.",
  description: "Explore practical online courses, learn from expert instructors, and build skills for your future with SmartLearn.",
};

const categoryIcons = {
  "Web Development": Laptop,
  Programming: Code2,
  "Graphic Design": Palette,
  "Digital Marketing": Sparkles,
  Cybersecurity: ShieldCheck,
  "Mobile App Development": Smartphone,
  "Database Management": Database,
  "Artificial Intelligence": Brain,
};

const benefits = [
  { icon: Video, title: "Learn Anywhere", text: "Fit flexible lessons around your life and schedule." },
  { icon: Award, title: "Expert Instructors", text: "Learn from people who bring real experience." },
  { icon: Code2, title: "Practical Projects", text: "Turn fresh ideas into skills you can put to work." },
  { icon: BookOpen, title: "Learn at Your Pace", text: "Revisit lessons and move forward when you are ready." },
  { icon: Sparkles, title: "Affordable Learning", text: "Discover accessible courses across popular subjects." },
  { icon: CheckCircle2, title: "Beginner Friendly", text: "Start with clear foundations and build confidence." },
];

const testimonials = [
  { name: "Mia Thompson", role: "Aspiring web developer", image: "https://i.pravatar.cc/160?img=32", text: "The lessons were clear, practical, and easy to fit around my work. I feel much more confident starting my first project." },
  { name: "Alex Rivera", role: "Small business owner", image: "https://i.pravatar.cc/160?img=15", text: "I found a great introduction to digital marketing and finally understand how to plan useful content for my customers." },
  { name: "Priya Sharma", role: "Lifelong learner", image: "https://i.pravatar.cc/160?img=44", text: "I love being able to explore new subjects at my own pace. SmartLearn makes getting started feel simple." },
];

export default function HomePage() {
  const featuredCourses = [courses[0], courses[6], courses[7]];
  const popularCategories = categories.slice(0, 8);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow"><Sparkles size={15} /> YOUR NEXT CHAPTER STARTS HERE</span>
          <h1>Learn Without <span>Limits.</span></h1>
          <p>Learn new skills. Build your future. Discover practical courses and inspiring instructors ready to help you take the next step.</p>
          <form className="hero-search" action="/courses" method="get">
            <Search size={20} aria-hidden="true" />
            <label className="visually-hidden" htmlFor="course-search">Search courses</label>
            <input id="course-search" type="search" name="q" placeholder="What would you like to learn?" />
            <button type="submit" className="button button-primary">Find a course</button>
          </form>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              {testimonials.map(person => <Image key={person.name} src={person.image} alt="" width={40} height={40} />)}
            </div>
            <p><strong>5,000+ learners</strong><br />building skills for tomorrow</p>
          </div>
        </div>
        <div className="hero-visual">
          <Image className="hero-image" src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200" alt="Students learning together around a table" width={1200} height={900} priority />
          <div className="hero-float-card"><span className="float-icon"><Play size={18} fill="currentColor" /></span><span><strong>Learn by doing</strong><small>Skills for the real world</small></span></div>
          <div className="hero-rating"><Star size={16} fill="currentColor" /><strong>4.9/5</strong><span>learner rating</span></div>
        </div>
      </section>

      <section className="stats-strip" aria-label="SmartLearn statistics">
        <div><strong>5,000<span>+</span></strong><p>Happy students</p></div>
        <div><strong>100<span>+</span></strong><p>Online courses</p></div>
        <div><strong>50<span>+</span></strong><p>Expert instructors</p></div>
        <div><strong>95<span>%</span></strong><p>Student satisfaction</p></div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><span className="eyebrow">FIND YOUR NEXT SKILL</span><h2>Explore popular categories</h2><p>Choose a path that matches your curiosity and goals.</p></div>
          <Link className="text-link" href="/categories">Browse all categories <ArrowRight size={17} /></Link>
        </div>
        <div className="category-grid home-category-grid">
          {popularCategories.map(name => {
            const Icon = categoryIcons[name] || BriefcaseBusiness;
            const count = courses.filter(course => course.category === name).length;
            return <Link className="category-card" key={name} href={`/courses?category=${encodeURIComponent(name)}`}>
              <span className="category-icon"><Icon size={23} /></span>
              <span className="category-name">{name}</span>
              <span className="category-count">{count} {count === 1 ? "course" : "courses"} <ArrowRight size={15} /></span>
            </Link>;
          })}
        </div>
      </section>

      <section className="section section-muted">
        <div className="section-heading">
          <div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>Featured courses</h2><p>Start with a popular course and learn something new today.</p></div>
          <Link className="text-link" href="/courses">Explore all courses <ArrowRight size={17} /></Link>
        </div>
        <div className="course-grid">{featuredCourses.map(course => <CourseCard key={course.id} course={course} />)}</div>
      </section>

      <section className="section">
        <div className="section-heading section-heading-centered">
          <div><span className="eyebrow">A BETTER WAY TO GROW</span><h2>Why learn with SmartLearn?</h2><p>Supportive learning designed to help you make meaningful progress.</p></div>
        </div>
        <div className="benefit-grid">
          {benefits.map(({ icon: Icon, title, text }, index) => <article className="benefit-card" key={title}>
            <span className={`benefit-icon benefit-icon-${index + 1}`}><Icon size={23} /></span><h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>
      </section>

      <section className="steps-section">
        <div className="section-heading section-heading-centered">
          <div><span className="eyebrow">SIMPLE TO GET STARTED</span><h2>Your learning journey, in three steps</h2><p>Start exploring today and take progress one lesson at a time.</p></div>
        </div>
        <div className="steps-grid">
          <article><span className="step-number">01</span><span className="step-icon"><Search /></span><h3>Explore courses</h3><p>Browse subjects and find a course that sparks your interest.</p></article>
          <article><span className="step-number">02</span><span className="step-icon"><BookOpen /></span><h3>Choose your course</h3><p>Compare details, meet instructors, and see what you will learn.</p></article>
          <article><span className="step-number">03</span><span className="step-icon"><GraduationCap /></span><h3>Start learning</h3><p>Follow the curriculum and build your skills at your own pace.</p></article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><span className="eyebrow">KIND WORDS FROM OUR LEARNERS</span><h2>Small steps, real progress</h2><p>See how learners are making space for new skills.</p></div>
        </div>
        <div className="testimonial-grid">
          {testimonials.map(person => <article className="testimonial-card" key={person.name}>
            <div className="testimonial-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
            <p>“{person.text}”</p>
            <div className="testimonial-author"><Image src={person.image} alt="" width={48} height={48} /><span><strong>{person.name}</strong><small>{person.role}</small></span></div>
          </article>)}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-decoration cta-decoration-one" /><div className="cta-decoration cta-decoration-two" />
        <span className="eyebrow">YOUR FUTURE IS A SKILL AWAY</span>
        <h2>Start Your Learning Journey Today!</h2>
        <p>Find a course you love and make your next step count.</p>
        <Link className="button button-white" href="/courses">Explore All Courses <ArrowRight size={18} /></Link>
      </section>
    </>
  );
}
