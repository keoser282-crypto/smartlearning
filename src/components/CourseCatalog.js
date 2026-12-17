"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import { categories, courses } from "@/data/courses";

function CatalogContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") || "";
  const categoryQuery = searchParams.get("category") || "All";
  const [search, setSearch] = useState(searchQuery);
  const [category, setCategory] = useState(categoryQuery);
  const [level, setLevel] = useState("All");
  const [price, setPrice] = useState("Any price");
  const [sort, setSort] = useState("popular");

  useEffect(() => {
    setSearch(searchQuery);
    setCategory(categoryQuery);
  }, [searchQuery, categoryQuery]);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = courses.filter(course => {
      const matchesSearch = `${course.title} ${course.instructor} ${course.category}`.toLowerCase().includes(query);
      const matchesCategory = category === "All" || course.category === category;
      const matchesLevel = level === "All" || course.level === level;
      const matchesPrice = price === "Any price" || (price === "Under $25" && course.price < 25) || (price === "$25–$30" && course.price >= 25 && course.price <= 30) || (price === "Over $30" && course.price > 30);
      return matchesSearch && matchesCategory && matchesLevel && matchesPrice;
    });

    return matches.sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "newest") return Number(b.id) - Number(a.id);
      return b.students - a.students;
    });
  }, [search, category, level, price, sort]);

  function clearFilters() {
    setSearch("");
    setCategory("All");
    setLevel("All");
    setPrice("Any price");
    setSort("popular");
  }

  return (
    <section className="section page-section">
      <div className="page-heading"><span className="eyebrow">YOUR NEXT SKILL STARTS HERE</span><h1>Find a course to love</h1><p>Explore practical, friendly courses created to help you keep moving forward.</p></div>
      <div className="catalog-controls">
        <label className="catalog-search"><Search size={19} /><span className="visually-hidden">Search courses</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search courses, topics, or instructors..." /></label>
        <div className="filter-toolbar">
          <div className="filter-toolbar-label"><SlidersHorizontal size={17} /> Refine your search</div>
          <label className="filter-select"><span>Level</span><select value={level} onChange={event => setLevel(event.target.value)}><option>All</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
          <label className="filter-select"><span>Price</span><select value={price} onChange={event => setPrice(event.target.value)}><option>Any price</option><option>Under $25</option><option>$25–$30</option><option>Over $30</option></select></label>
          <label className="filter-select"><span>Sort by</span><select value={sort} onChange={event => setSort(event.target.value)}><option value="popular">Most popular</option><option value="rating">Highest rated</option><option value="newest">Newest</option></select></label>
        </div>
      </div>
      <div className="filter-list" aria-label="Filter by category">
        {["All", ...categories].map(item => <button type="button" key={item} className={category === item ? "filter-active" : ""} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <div className="catalog-results-heading"><p className="result-count"><strong>{filteredCourses.length}</strong> {filteredCourses.length === 1 ? "course" : "courses"} to explore</p>{(search || category !== "All" || level !== "All" || price !== "Any price") && <button className="text-button" type="button" onClick={clearFilters}>Clear filters</button>}</div>
      {filteredCourses.length ? <div className="course-grid">{filteredCourses.map(course => <CourseCard key={course.id} course={course} />)}</div> : <div className="empty-state"><span className="empty-icon"><Search size={26} /></span><h2>No courses found</h2><p>Try adjusting your search or filters to discover more courses.</p><button className="button button-primary" type="button" onClick={clearFilters}>Clear all filters</button></div>}
    </section>
  );
}

export default function CourseCatalog() {
  return <Suspense fallback={<section className="section page-section"><p className="loading-message">Finding courses for you...</p></section>}><CatalogContent /></Suspense>;
}
