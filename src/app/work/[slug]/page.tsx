
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectSlug } from "@/data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

function ProjectLoading() {
  return (
    <main className="project-detail-page">
      <p style={{ padding: "100px 7%" }}>Loading project...</p>
    </main>
  );
}

export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<ProjectLoading />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: Props) {
  const { slug } = await params;

  const projectIndex = projects.findIndex(
    (project) => getProjectSlug(project.name) === slug
  );

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];

  const previousProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];

  const nextProject =
    projects[(projectIndex + 1) % projects.length];

  return (
    <main className="project-detail-page">

      <nav className="navbar">
        <Link href="/" className="logo">
          <img src="/destines-logo-dark.svg" alt="Destine's Designs" />
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/work">All Work</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#contact" className="nav-contact">
            Let's talk ↗
          </Link>
        </div>
      </nav>

      <section className="project-detail-hero">
        <Link href="/work" className="project-back-link">
          ← BACK TO ALL WORK
        </Link>

        <p className="section-label">{project.category}</p>
        {project.status && (
          <p className="project-status">{project.status}</p>
        )}

        <h1>
          {project.name}<span>.</span>
        </h1>

        <p className="project-detail-description">
          {project.description}
        </p>

        {project.image && (
          <div className={`project-detail-image ${project.className}`}>
            <img
              src={project.image}
              alt={`${project.name} project presentation`}
            />
          </div>
        )}
      </section>

      {project.overview && (
        <section className="case-study-section">
          <p className="section-label">01 / THE PROJECT</p>
          <h2>Behind the idea.</h2>
          <p className="case-study-copy">{project.overview}</p>
        </section>
      )}

      {project.creativeDirection && (
        <section className="case-study-section case-study-alt">
          <p className="section-label">02 / CREATIVE DIRECTION</p>
          <h2>A distinct visual personality.</h2>
          <p className="case-study-copy">
            {project.creativeDirection}
          </p>
        </section>
      )}

      {project.colourPalette && project.colourPalette.length > 0 && (
        <section className="case-study-section">
          <p className="section-label">03 / COLOUR STORY</p>
          <h2>A palette with personality.</h2>

          <div className="case-study-colours">
            {project.colourPalette.map((colour) => (
              <div className="case-study-colour" key={colour.hex}>
                <div
                  className="case-study-swatch"
                  style={{ backgroundColor: colour.hex }}
                />
                <h3>{colour.name}</h3>
                <p>{colour.hex}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {project.brandElements && (
        <section className="case-study-section case-study-alt">
          <p className="section-label">
            {project.category.includes("Web Design")
              ? "03 / WEBSITE EXPERIENCE"
              : "04 / BRAND ELEMENTS"}
          </p>
          <h2>
            {project.category.includes("Web Design")
              ? "Designed to flow."
              : "More than just a logo."}
          </h2>
          <p className="case-study-copy">{project.brandElements}</p>
        </section>
      )}

      {project.applications && (
        <section className="case-study-section">
          <p className="section-label">
            {project.category.includes("Web Design")
              ? "04 / DEVELOPMENT"
              : "05 / BRAND APPLICATIONS"}
          </p>
          <h2>
            {project.category.includes("Web Design")
              ? "Built for the experience."
              : "Bringing the identity to life."}
          </h2>
          <p className="case-study-copy">{project.applications}</p>
        </section>
      )}

      {project.tools && project.tools.length > 0 && (
        <section className="case-study-tools">
          <p className="section-label">TOOLS & SOFTWARE</p>
          <div className="case-study-tool-list">
            {project.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </section>
      )}

      {project.gallery && project.gallery.length > 0 && (
        <section className="case-study-gallery">
          <p className="section-label">SELECTED VISUALS</p>
          <h2>The details.</h2>

          <div className="case-study-gallery-grid">
            {project.gallery.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`${project.name} visual ${index + 1}`}
              />
            ))}
          </div>
        </section>
      )}

      <section className="project-navigation">
        <Link href={`/work/${getProjectSlug(previousProject.name)}`}>
          <span>PREVIOUS PROJECT</span>
          <h3>{previousProject.name} ↗</h3>
        </Link>

        <Link href={`/work/${getProjectSlug(nextProject.name)}`}>
          <span>NEXT PROJECT</span>
          <h3>{nextProject.name} ↗</h3>
        </Link>
      </section>

      <section className="project-detail-contact">
        <p className="section-label">HAVE A PROJECT IN MIND?</p>
        <h2>Let's create something meaningful.</h2>
        <a href="mailto:hello@destinesdesigns.com">
          START A PROJECT ↗
        </a>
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
