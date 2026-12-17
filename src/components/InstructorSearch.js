"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import InstructorCard from "@/components/InstructorCard";
import { courses, instructors } from "@/data/courses";

export default function InstructorSearch() {
  const [search, setSearch] = useState("");
  const filteredInstructors = useMemo(() => {
    const query = search.trim().toLowerCase();
    return instructors.filter(person => `${person.name} ${person.title} ${person.subject} ${person.expertise.join(" ")}`.toLowerCase().includes(query));
  }, [search]);

  return (
    <>
      <label className="catalog-search instructor-search"><Search size={19} /><span className="visually-hidden">Search instructors</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search by name, expertise, or subject..." /></label>
      <p className="result-count instructor-result-count">{filteredInstructors.length} instructors</p>
      {filteredInstructors.length ? <div className="instructor-grid">{filteredInstructors.map(person => <InstructorCard key={person.name} instructor={person} courseCount={courses.filter(course => course.instructor === person.name).length} />)}</div> : <div className="empty-state"><span className="empty-icon"><Search size={26} /></span><h2>No instructors found</h2><p>Try searching for a different name or subject.</p><button className="button button-primary" type="button" onClick={() => setSearch("")}>Clear search</button></div>}
    </>
  );
}
