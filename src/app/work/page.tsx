
"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, getProjectSlug } from "@/data/projects";

const filters = [
  { label: "All Work", value: "all" },
  { label: "Client Work", value: "client" },
  { label: "Logo Revamps", value: "revamp" },
  { label: "Concept Projects", value: "concept" },
];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = projects.filter(
    (project) =>
      activeFilter === "all" || project.type === activeFilter
  );

  return (
    <main className="portfolio-page">
      <nav className="navbar">
        <Link href="/" className="logo">
          <img src="/destines-logo-dark.svg" alt="Destine's Designs" />
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/work">Work</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact" className="nav-contact">
            Let's talk ↗
          </Link>
        </div>
      </nav>

      <section className="work-section">
        <div className="section-heading">
          <div>
            <p className="section-label">THE CREATIVE ARCHIVE · 2026</p>
            <h1>Selected work<span>.</span></h1>
          </div>

          <p>
            A collection of identities, ideas and digital experiences.
            Each project tells a different story.
          </p>
        </div>

        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={`filter-button ${
                activeFilter === filter.value ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {filteredProjects.map((project) => (
            <Link
              href={`/work/${getProjectSlug(project.name)}`}
              className="project-card"
              key={project.number}
            >
              <div className="project-card-top">
                <span className="project-number">
                  {project.number}
                </span>
                <span className="project-arrow">↗</span>
              </div>

              <div className={`project-image ${project.className}`}>
                {project.image ? (
                  <img
                    className="project-thumbnail"
                    src={project.image}
                    alt={`${project.name} project`}
                  />
                ) : (
                  <div className="project-placeholder">
                    <span>{project.name}</span>
                  </div>
                )}
              </div>

              <div className="project-info">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.category}</p>
                </div>
                <span className="project-description">
                  {project.description}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer>
        <Link href="/" className="logo">
          <img src="/destines-logo-dark.svg" alt="Destine's Designs" />
        </Link>
        <p>Thoughtfully designed. Intentionally made.</p>
        <p>© 2026 Destine's Designs</p>
      </footer>
    </main>
  );
}
