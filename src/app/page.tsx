"use client";

import { useState } from "react";

const projects = [
  // FEATURED BRAND IDENTITY
  {
    number: "01",
    name: "Citrus",
    category: "Brand Identity · Concept Project",
    type: "concept",
    description: "A fresh, vibrant visual identity built around personality and colour.",
    className: "project-citrus",
    image: "/projects/citrus.jpg",
  },

  // CLIENT WORK
  {
    number: "02",
    name: "The Honest Hour",
    category: "Client Work",
    type: "client",
    description: "A creative design project developed for a client brand.",
    className: "project-honest-hour",
  },
  {
    number: "03",
    name: "Shawn's Sanctuary",
    category: "Client Work",
    type: "client",
    description: "A visual design project created to establish a distinct brand presence.",
    className: "project-shawns-sanctuary",
  },
  {
    number: "04",
    name: "Keesi's Bakery Delights",
    category: "Client Work",
    type: "client",
    description: "A design project created for a bakery business.",
    className: "project-keesis-bakery",
  },
  {
    number: "05",
    name: "Fine Cutz",
    category: "Client Work",
    type: "client",
    description: "A creative design project for a barbering business.",
    className: "project-fine-cutz",
  },
  {
    number: "06",
    name: "Cindy's Nail Bar",
    category: "Client Work",
    type: "client",
    description: "A design project created for a beauty business.",
    className: "project-cindys-nail-bar",
  },
  {
    number: "07",
    name: "Jay Luxe Aesthetic",
    category: "Client Work",
    type: "client",
    description: "A visual design project for an aesthetics brand.",
    className: "project-jay-luxe",
  },
  {
    number: "08",
    name: "Elite Lashes",
    category: "Client Work",
    type: "client",
    description: "A design project created for a lash and beauty business.",
    className: "project-elite-lashes",
  },
  {
    number: "09",
    name: "Loops of Love",
    category: "Client Work",
    type: "client",
    description: "A creative design project developed for a client brand.",
    className: "project-loops-of-love",
  },
  {
    number: "10",
    name: "Minus Forty Five",
    category: "Client Work",
    type: "client",
    description: "A visual design project created for a client.",
    className: "project-minus-forty-five",
    image: "/projects/minus-forty-five.png",
  },
  {
    number: "11",
    name: "Swift Wings",
    category: "Client Work",
    type: "client",
    description: "A creative design project developed for a client brand.",
    className: "project-swift-wings",
  },
  {
    number: "12",
    name: "Jalisa's Cakes and Pastries",
    category: "Client Work",
    type: "client",
    description: "A design project created for a cakes and pastries business.",
    className: "project-jalisas-cakes",
  },
  {
    number: "13",
    name: "Bachique J'ouvert",
    category: "Web Design · Development",
    type: "client",
    description: "A bold digital experience for a Caribbean carnival brand.",
    className: "project-bachique",
  },
  {
    number: "14",
    name: "Futture Photography",
    category: "Web Design · Development",
    type: "client",
    description: "An immersive portfolio experience for a photography brand.",
    className: "project-futture",
  },

  // LOGO REVAMPS
  {
    number: "15",
    name: "A Taste of Love",
    category: "Logo Revamp",
    type: "revamp",
    description: "A refreshed logo design for an existing brand.",
    className: "project-taste-of-love",
  },
  {
    number: "16",
    name: "MRCJ",
    category: "Logo Revamp",
    type: "revamp",
    description: "A logo refresh created to give an existing identity a new look.",
    className: "project-mrcj",
  },
  {
    number: "17",
    name: "Konfection Konnection",
    category: "Logo Revamp",
    type: "revamp",
    description: "A refreshed logo design for an existing business.",
    className: "project-konfection-konnection",
  },
  {
    number: "18",
    name: "Just Juiced",
    category: "Logo Revamp",
    type: "revamp",
    description: "A logo redesign exploring a refreshed brand identity.",
    className: "project-just-juiced",
  },
  {
    number: "19",
    name: "Ifill Music Academy",
    category: "Logo Design",
    type: "revamp",
    description: "A logo design developed for a music academy.",
    className: "project-ifill-music-academy",
  },

  // CONCEPT & PASSION PROJECTS
  {
    number: "20",
    name: "Fleurs",
    category: "Concept Project",
    type: "concept",
    description: "An independently developed creative branding concept.",
    className: "project-fleurs",
  },
  {
    number: "21",
    name: "Connect",
    category: "Concept Project",
    type: "concept",
    description: "An independently developed creative branding concept.",
    className: "project-connect",
  },
  {
    number: "22",
    name: "Mabu",
    category: "Concept Project",
    type: "concept",
    description: "An independently developed creative branding concept.",
    className: "project-mabu",
  },
  {
    number: "23",
    name: "Serendipity",
    category: "Concept Project",
    type: "concept",
    description: "An independently developed creative branding concept.",
    className: "project-serendipity",
  },
  {
    number: "24",
    name: "Sushi Zen",
    category: "Concept Project",
    type: "concept",
    description: "An independently developed creative branding concept.",
    className: "project-sushi-zen",
  },
  {
    number: "25",
    name: "Tazza",
    category: "Concept Project",
    type: "concept",
    description: "An independently developed creative branding concept.",
    className: "project-tazza",
  },
  {
    number: "26",
    name: "Tiger Cove",
    category: "Concept Project",
    type: "concept",
    description: "An independently developed creative branding concept.",
    className: "project-tiger-cove",
    image: "/projects/tiger-cove.jpg",
  },
  {
    number: "27",
    name: "Scoops",
    category: "Concept Project",
    type: "concept",
    description: "An independently developed creative branding concept.",
    className: "project-scoops",
    image: "/projects/scoops.jpg",
  },
  {
    number: "28",
    name: "Just Juice",
    category: "Concept Project",
    type: "concept",
    description: "An independently developed creative branding concept.",
    className: "project-just-juice",
  },
  {
    number: "29",
    name: "Picante",
    category: "Concept Project",
    type: "concept",
    description: "An independently developed creative branding concept.",
    className: "project-picante",
  },
];


export default function Home() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { label: "All Work", value: "all" },
    { label: "Client Work", value: "client" },
    { label: "Logo Revamps", value: "revamp" },
    { label: "Concept Projects", value: "concept" },
  ];

  const filteredProjects = projects.filter(
    (project) =>
      activeFilter === "all" || project.type === activeFilter
  );

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="logo">
          <img src="/destines-logo-dark.svg" alt="Destine's Designs" />
        </a>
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
            <p className="section-label">SELECTED PROJECTS · 2026</p>
            <h2>Selected work<span>.</span></h2>
          </div>
          <p>A collection of identities, ideas and digital experiences.</p>
        </div>

        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={`filter-button ${activeFilter === filter.value ? "active" : ""
                }`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.number}>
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

                <span className="project-number">{project.number}</span>
                <span className="project-arrow">↗</span>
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
            </article>
          ))}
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
        <a href="mailto:hello@destinesdesigns.com" className="contact-link">
          START A PROJECT ↗
        </a>
        <div className="contact-decoration" aria-hidden="true">
          <img src="/destines-logo-light.svg" alt="" />
        </div>
      </section>

      <footer>
        <a href="#" className="logo">
          <img src="/destines-logo-dark.svg" alt="Destine's Designs" />
        </a>
        <p>Thoughtfully designed. Intentionally made.</p>
        <p>© 2026 Destine's Designs</p>
      </footer>
    </main>
  );
}
