import Link from "next/link";
import {
  ArrowUpRight, Brain, BriefcaseBusiness, Code2, Database, Globe2,
  Laptop, Palette, ShieldCheck, Smartphone, Sparkles,
} from "lucide-react";
import { categories, courses, categoryDetails } from "@/data/courses";

export const metadata = {
  title: "Course Categories | SmartLearn",
  description: "Explore online learning paths in technology, design, business, languages, and more.",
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
  "Business Management": BriefcaseBusiness,
  "English Language": Globe2,
};

export default function CategoriesPage() {
  return (
    <section className="section page-section">
      <div className="page-heading"><span className="eyebrow">LEARNING PATHS</span><h1>Find your field of interest</h1><p>Explore a subject, find a new direction, and start learning at your own pace.</p></div>
      <div className="category-grid category-page-grid">
        {categories.map(category => {
          const Icon = categoryIcons[category] || Globe2;
          const details = categoryDetails.find(item => item.name === category);
          const count = courses.filter(course => course.category === category).length;
          return <article className="category-card category-page-card" key={category}>
            <span className="category-icon"><Icon size={25} /></span>
            <h2>{category}</h2>
            <p>{details?.description}</p>
            <div className="category-card-bottom"><span>{count} {count === 1 ? "course" : "courses"}</span><Link className="category-explore" href={`/courses?category=${encodeURIComponent(category)}`}>Explore courses <ArrowUpRight size={16} /></Link></div>
          </article>;
        })}
      </div>
    </section>
  );
}
