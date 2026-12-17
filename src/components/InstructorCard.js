import Image from "next/image";
import { BookOpen, Star } from "lucide-react";

export default function InstructorCard({ instructor, courseCount }) {
  return (
    <article className="instructor-card">
      <div className="instructor-card-banner" aria-hidden="true" />
      <div className="instructor-card-content">
        <Image className="instructor-avatar" src={instructor.image} alt={instructor.name} width={400} height={400} />
        <span className="instructor-subject">{instructor.subject}</span>
        <h2>{instructor.name}</h2>
        <p className="instructor-title">{instructor.title}</p>
        <p className="instructor-bio">{instructor.bio}</p>
        <div className="expertise-list">
          {instructor.expertise.map(item => <span key={item}>{item}</span>)}
        </div>
        <div className="instructor-stats">
          <span><Star size={16} fill="currentColor" />{instructor.rating} rating</span>
          <span><BookOpen size={16} />{courseCount} {courseCount === 1 ? "course" : "courses"}</span>
        </div>
      </div>
    </article>
  );
}
