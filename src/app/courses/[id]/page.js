import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, BookOpen, CheckCircle2, Clock3, GraduationCap, ListChecks,
  Play, Star, Users,
} from "lucide-react";
import { courses, instructors } from "@/data/courses";

export function generateStaticParams() {
  return courses.map(course => ({ id: course.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const course = courses.find(item => item.id === id);
  return course
    ? { title: `${course.title} | SmartLearn`, description: course.description }
    : { title: "Course not found | SmartLearn" };
}

export default async function CourseDetailsPage({ params }) {
  const { id } = await params;
  const course = courses.find(item => item.id === id);
  if (!course) notFound();

  const instructor = instructors.find(person => person.name === course.instructor);

  return (
    <>
      <section className="course-detail-hero">
        <div className="course-detail-hero-inner">
          <Link href="/courses" className="back-link"><ArrowLeft size={17} /> All courses</Link>
          <span className="category-tag">{course.category}</span>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <div className="detail-byline">
            {instructor && <Image src={instructor.image} alt="" width={42} height={42} />}
            <span>Created by <strong>{course.instructor}</strong></span>
            <span className="detail-rating"><Star size={16} fill="currentColor" /> {course.rating} <span>({course.students.toLocaleString()} learners)</span></span>
          </div>
          <div className="detail-quick-facts"><span><GraduationCap size={17} />{course.level}</span><span><Clock3 size={17} />{course.duration}</span><span><BookOpen size={17} />Self-paced</span></div>
        </div>
      </section>

      <div className="section detail-page-layout">
        <main className="details-main">
          <section className="detail-section" id="overview">
            <span className="eyebrow">COURSE OVERVIEW</span>
            <h2>Build skills you can put to use</h2>
            <p className="details-description">{course.overview}</p>
          </section>
          <section className="detail-section outcomes-panel">
            <h2>What you will learn</h2>
            <ul className="outcomes-grid">{course.outcomes.map(item => <li key={item}><CheckCircle2 size={19} />{item}</li>)}</ul>
          </section>
          <section className="detail-section" id="curriculum">
            <div className="curriculum-heading"><div><span className="eyebrow">YOUR LEARNING PATH</span><h2>Course curriculum</h2></div><span>{course.curriculum.length} chapters · {course.duration}</span></div>
            <div className="curriculum-list">
              {course.curriculum.map((chapter, index) => <details className="curriculum-chapter" key={chapter.title} open={index === 0}>
                <summary><span className="chapter-number">{String(index + 1).padStart(2, "0")}</span><strong>{chapter.title}</strong><span>{chapter.lessons.length} lessons</span></summary>
                <ul>{chapter.lessons.map(lesson => <li key={lesson}><Play size={14} />{lesson}</li>)}</ul>
              </details>)}
            </div>
          </section>
          <section className="detail-section">
            <h2>Course requirements</h2>
            <ul className="requirements-list">{course.requirements.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
          {instructor && <section className="detail-section">
            <span className="eyebrow">MEET YOUR INSTRUCTOR</span>
            <article className="detail-instructor">
              <Image src={instructor.image} alt={instructor.name} width={110} height={110} />
              <div><h2>{instructor.name}</h2><p className="instructor-title">{instructor.title}</p><p>{instructor.bio}</p><div className="expertise-list">{instructor.expertise.map(item => <span key={item}>{item}</span>)}</div></div>
            </article>
          </section>}
          <section className="detail-section">
            <div className="curriculum-heading"><div><span className="eyebrow">LEARNER FEEDBACK</span><h2>Student reviews</h2></div><span className="detail-rating"><Star size={16} fill="currentColor" /> {course.rating} average</span></div>
            <div className="review-list">{course.reviews.map(review => <article className="review-card" key={review.name}>
              <div className="review-top"><strong>{review.name}</strong><span className="testimonial-stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, index) => <Star key={index} size={15} fill="currentColor" />)}</span></div><p>{review.comment}</p>
            </article>)}</div>
          </section>
        </main>
        <aside className="details-box">
          <Image className="details-image" src={course.image} alt="" width={900} height={600} priority />
          <div className="details-box-content">
            <span className="eyebrow">YOUR NEXT STEP</span>
            <div className="details-price">${course.price}</div>
            <p className="muted">One-time sample course price</p>
            <Link href="#curriculum" className="button button-primary full-button">Start Learning <ArrowLeft className="button-arrow-down" size={17} /></Link>
            <p className="course-notice">This is a demo course. No purchase or enrollment is processed.</p>
            <hr />
            <p className="details-includes"><ListChecks size={18} /> {course.curriculum.length} curriculum chapters</p>
            <p className="details-includes"><Clock3 size={18} /> {course.duration} of learning</p>
            <p className="details-includes"><Users size={18} /> {course.students.toLocaleString()} learners</p>
          </div>
        </aside>
      </div>
    </>
  );
}
