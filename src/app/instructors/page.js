import InstructorSearch from "@/components/InstructorSearch";

export const metadata = {
  title: "Meet Our Instructors | SmartLearn",
  description: "Meet experienced SmartLearn instructors in technology, design, marketing, and more.",
};

export default function InstructorsPage() {
  return <section className="section page-section">
    <div className="page-heading"><span className="eyebrow">LEARN FROM THE BEST</span><h1>Meet your instructors</h1><p>Friendly experts sharing their experience to help you build useful skills.</p></div>
    <InstructorSearch />
  </section>;
}
