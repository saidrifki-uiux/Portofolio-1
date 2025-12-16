import { useEffect, useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setActive(e.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach(sec => observer.observe(sec));

    return () => sections.forEach(sec => observer.unobserve(sec));
  }, []);

  // Fungsi untuk handle click
  const handleClick = (sectionId) => {
    setActive(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="nav">
      <button 
        className={`nav-link ${active === "hero" ? "active" : ""}`}
        onClick={() => handleClick("hero")}
      >
        Home
      </button>
      
      <button 
        className={`nav-link ${active === "about" ? "active" : ""}`}
        onClick={() => handleClick("about")}
      >
        About
      </button>
      
      <button 
        className={`nav-link ${active === "projects" ? "active" : ""}`}
        onClick={() => handleClick("projects")}
      >
        Projects
      </button>
      
      <button 
        className={`nav-link ${active === "contact" ? "active" : ""}`}
        onClick={() => handleClick("contact")}
      >
        Contact
      </button>
    </nav>
  );
}