
"use client";

import Link from "next/link";
import { projects, getProjectSlug } from "@/data/projects";

const featuredProjects = projects.filter((project) =>
  ["Citrus", "Bachique J'ouvert", "Futture Photography", "Minus Forty Five"].includes(project.name)
);

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <Link href="/" className="logo">
          <img src="/destines-logo-dark.svg" alt="Destine's Designs" />
        </Link>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-contact">Let's talk ↗</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-top">
          <span>INDEPENDENT CREATIVE STUDIO</span>
          <span>TRINIDAD & TOBAGO · AVAILABLE FOR PROJECTS</span>
        </div>

        <div className="hero-content">
          <p className="eyebrow">DESIGN WITH INTENTION.</p>
          <h1>
            Thoughtful design.
            <br />
            <span>Meaningful</span> impact.
          </h1>
          <div className="hero-bottom">
            <p>
              I create distinctive brand identities and digital experiences
              for businesses with something to say.
            </p>
            <a href="#work" className="text-link">
              EXPLORE MY WORK <span>↘</span>
            </a>
          </div>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <img src="/destines-logo-dark.svg" alt="" />
        </div>
      </section>

      <section className="intro" id="about">
        <p className="section-label">A LITTLE INTRODUCTION</p>
        <h2>
          Good design isn't just about how something looks.
          It's about how it <span>makes people feel.</span>
        </h2>
        <p className="intro-copy">
          Destine's Designs is an independent creative studio focused on
          bringing ideas to life through considered visuals, thoughtful
          branding and purposeful web experiences.
        </p>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <div>
            <p className="section-label">A FEW SELECTED PROJECTS · 2026</p>
            <h2>Selected work<span>.</span></h2>
          </div>
          <p>
            A glimpse into the identities, ideas and digital experiences
            I've brought to life.
          </p>
        </div>

        <div className="project-grid">
          {featuredProjects.map((project) => (
            <Link
              href={`/work/${getProjectSlug(project.name)}`}
              className="project-card"
              key={project.number}
            >
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                <span className="project-arrow">↗</span>
              </div>

              <div className={`project-image ${project.className}`}>
                {project.image ? (
                  <img
                    className="project-thumbnail"
                    src={project.image}
                    alt={`${project.name} project preview`}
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

        <div className="view-all-projects">
          <Link href="/work" className="text-link">
            VIEW ALL PROJECTS <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="services" id="services">
        <p className="section-label">WHAT I CAN DO FOR YOU</p>
        <h2>Creative solutions<br />for growing ideas.</h2>

        <div className="service-list">
          <div className="service-item">
            <span>01</span>
            <h3>Brand Identity</h3>
            <p>Logos, visual systems, typography and brand guidelines.</p>
            <span>↗</span>
          </div>
          <div className="service-item">
            <span>02</span>
            <h3>Graphic Design</h3>
            <p>Digital graphics, promotional materials and creative direction.</p>
            <span>↗</span>
          </div>
          <div className="service-item">
            <span>03</span>
            <h3>Web Development</h3>
            <p>Custom-built websites designed to bring brands online.</p>
            <span>↗</span>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="section-label">HAVE SOMETHING IN MIND?</p>
        <h2>Let's make<br /><span>something happen.</span></h2>
        <a
          href="mailto:hello@destinesdesigns.com?subject=Project%20Enquiry%20-%20Destine's%20Designs"
          className="contact-link"
        >
          START A PROJECT ↗
        </a>
        <div className="contact-decoration" aria-hidden="true">
          <img src="/destines-logo-light.svg" alt="" />
        </div>
      </section>


      <footer className="site-footer">
        <div className="footer-top">
          <Link href="/" className="logo">
            <img src="/destines-logo-dark.svg" alt="Destine's Designs" />
          </Link>

          <div className="footer-links">
            <Link href="/work">Portfolio</Link>
            <Link href="/#services">Services</Link>
            <a href="mailto:hello@destinesdesigns.com">Email ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Thoughtfully designed. Intentionally made.</p>
          <p>© 2026 Destine's Designs</p>
        </div>
      </footer>

    </main>
  );
}
