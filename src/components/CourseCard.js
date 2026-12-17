import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, Star, Users } from "lucide-react";

export default function CourseCard({ course }) {
  return (
    <article className="course-card">
      <Link className="course-image-link" href={`/courses/${course.id}`} aria-label={`View ${course.title}`}>
        <Image className="course-card-image" src={course.image} alt="" width={900} height={600} />
        <span className="category-tag">{course.category}</span>
      </Link>
      <div className="course-content">
        <div className="course-card-rating"><Star size={16} fill="currentColor" /> <span>{course.rating}</span><span className="rating-count">({course.students.toLocaleString()} learners)</span></div>
        <h3><Link href={`/courses/${course.id}`}>{course.title}</Link></h3>
        <p className="instructor">By {course.instructor}</p>
        <div className="course-card-meta">
          <span><Clock3 size={15} />{course.duration}</span>
          <span><Users size={15} />{course.students.toLocaleString()}</span>
        </div>
        <div className="course-bottom">
          <strong>${course.price}</strong>
          <Link className="course-details-link" href={`/courses/${course.id}`}>View details <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </article>
  );
}
