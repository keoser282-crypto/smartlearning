import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Brain, BriefcaseBusiness, Code2, Database,
  Globe2, GraduationCap, Laptop, Palette, Search, ShieldCheck, Smartphone, Sparkles,
} from "lucide-react";
import { categories, courses, categoryDetails } from "@/data/courses";

export const metadata = {
  title: "Course Categories | SmartLearn",
  description: "Explore online learning paths in technology, design, business, languages, and more.",
};

const categoryVisuals = {
  "Web Development": { icon: Laptop, image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700", accent: "#7353e8" },
  Programming: { icon: Code2, image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=700", accent: "#18a66a" },
  "Graphic Design": { icon: Palette, image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=700", accent: "#f47721" },
  "Digital Marketing": { icon: Sparkles, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700", accent: "#3178ed" },
  Cybersecurity: { icon: ShieldCheck, image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=700", accent: "#09a6b5" },
  "Mobile App Development": { icon: Smartphone, image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?w=700", accent: "#e64c83" },
  "Database Management": { icon: Database, image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=700", accent: "#7651da" },
  "Artificial Intelligence": { icon: Brain, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=700", accent: "#008f9d" },
  "Business Management": { icon: BriefcaseBusiness, image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700", accent: "#e39b21" },
  "English Language": { icon: Globe2, image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700", accent: "#d7527a" },
};

export default function CategoriesPage() {
  return (
    <>
      <section className="categories-hero">
        <div className="categories-hero-copy">
          <span className="categories-kicker"><GraduationCapIcon /> Learn <i>•</i> Practice <i>•</i> Grow</span>
          <h1>Find your field of <span>interest.</span></h1>
          <p>Explore a subject, find a new direction, and start learning at your own pace.</p>
          <form className="categories-search" action="/courses" method="get">
            <Search size={20} aria-hidden="true" />
            <label className="visually-hidden" htmlFor="category-course-search">Search courses</label>
            <input id="category-course-search" type="search" name="q" placeholder="Search for courses..." />
            <button type="submit">Search <ArrowRight size={17} /></button>
          </form>
        </div>
        <div className="categories-hero-visual">
          <Image src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1100" alt="Learners working together on a course" width={1100} height={780} priority />
          <span className="categories-hero-note"><Sparkles size={16} /> Learn anytime, anywhere</span>
        </div>
      </section>
      <section className="category-directory section">
        <div className="category-directory-heading">
          <div><span className="eyebrow">CHOOSE YOUR NEXT STEP</span><h2>Explore learning paths</h2><p>Find a topic that inspires you and start building useful skills.</p></div>
          <span className="category-total">{categories.length} learning paths</span>
        </div>
        <div className="category-feature-grid">
          {categories.map((category, index) => {
            const visual = categoryVisuals[category] || categoryVisuals["Web Development"];
            const Icon = visual.icon;
            const details = categoryDetails.find(item => item.name === category);
            const matchingCourses = courses.filter(course => course.category === category);
            const levels = [...new Set(matchingCourses.map(course => course.level))];
            const levelLabel = levels.length === 1 ? levels[0] : "All levels";
            return (
              <Link className="category-feature-card" key={category} href={`/courses?category=${encodeURIComponent(category)}`} style={{ "--category-accent": visual.accent }}>
                <span className="category-feature-icon"><Icon size={22} /></span>
                <div className="category-feature-copy">
                  <h3>{category}</h3>
                  <p>{details?.description}</p>
                  <span className="category-feature-meta">{matchingCourses.length} {matchingCourses.length === 1 ? "course" : "courses"} <i /> {levelLabel}</span>
                  <span className="category-feature-action">Explore courses <ArrowRight size={15} /></span>
                </div>
                <Image className={`category-feature-image category-feature-image-${index + 1}`} src={visual.image} alt="" width={700} height={460} />
                <span className="category-feature-glow" />
              </Link>
            );
          })}
        </div>
      </section>
      <section className="categories-cta">
        <div className="categories-cta-decoration" />
        <div><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Start your learning journey today!</h2><p>Join curious learners and unlock your potential, one course at a time.</p></div>
        <Link className="button button-white" href="/courses">Browse all courses <ArrowUpRight size={17} /></Link>
      </section>
    </>
  );
}

function GraduationCapIcon() {
  return <GraduationCap size={16} aria-hidden="true" />;
}
