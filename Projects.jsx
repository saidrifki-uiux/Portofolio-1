import React, { useState } from "react";
import "./Projects.css";

const mock = [
  {
    id: 1,
    title: "UI Dashboard",
    desc: "Dashboard design for analytics",
  },
  {
    id: 2,
    title: "Real Estate",
    desc: "Landing page for apartments",
  },
  {
    id: 3,
    title: "E-commerce",
    desc: "Product listing and checkout",
  },
];

export default function Projects() {
  const [open, setOpen] = useState(null);

  return (
    <section id="projects" className="projects">
      <div className="wrap">
        <h2 className="title">Selected Projects</h2>

        <div className="grid">
          {mock.map((p, index) => (
            <article
              key={p.id}
              className="card"
              onClick={() => setOpen(p)}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="thumb" />

              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </article>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div className="modal" onClick={() => setOpen(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>{open.title}</h2>
            <p>{open.desc}</p>

            <p style={{ marginTop: "16px", color: "#bbb", fontSize: "14px" }}>
              This project showcases my ability to build clean UI layouts,
              create user flows, and optimize responsive interfaces using
              modern web technologies.
            </p>

            <button className="close" onClick={() => setOpen(null)}>
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}