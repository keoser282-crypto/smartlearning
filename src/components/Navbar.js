"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { GraduationCap, Menu, X } from "lucide-react";

const links = [
  ["Home", "/"],
  ["Courses", "/courses"],
  ["Categories", "/categories"],
  ["Instructors", "/instructors"],
  ["About Us", "/about"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <header className="navbar">
      <Link className="logo" href="/" onClick={() => setOpen(false)}>
        <GraduationCap size={31} />
        <span>SmartLearn</span>
      </Link>
      <button
        type="button"
        className="menu-button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="primary-navigation" aria-label="Main navigation" className={open ? "nav-links show" : "nav-links"}>
        {links.map(([label, href]) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              className={active ? "nav-link active" : "nav-link"}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
