import InstructorSearch from "@/components/InstructorSearch";
import { courses, instructors } from "@/data/courses";

export const metadata = {
  title: "Meet Our Instructors | SmartLearn",
  description: "Meet experienced SmartLearn instructors in technology, design, marketing, and more.",
};

export default function InstructorsPage() {
  const averageRating = (instructors.reduce((total, person) => total + person.rating, 0) / instructors.length).toFixed(1);

  return (
    <section className="section page-section instructor-page">
      <div className="instructor-page-heading">
        <div className="instructor-heading-copy"><span className="eyebrow">LEARN FROM THE BEST</span><h1>Meet your next mentor.</h1><p>Get to know the people behind the lessons. Learn from experienced instructors who love sharing what they know.</p></div>
        <div className="instructor-page-stats">
          <div><strong>{instructors.length}</strong><span>Expert instructors</span></div>
          <div><strong>{courses.length}</strong><span>Learning paths</span></div>
          <div><strong>{averageRating}<span className="instructor-stat-star">★</span></strong><span>Average rating</span></div>
        </div>
      </div>
      <InstructorSearch />
    </section>
  );
}
