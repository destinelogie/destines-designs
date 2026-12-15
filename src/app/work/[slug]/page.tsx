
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

        <h1>{project.name}<span>.</span></h1>

        <p className="project-detail-description">
          {project.description}
        </p>

        <div className={`project-detail-image ${project.className}`}>
          {project.image ? (
            <img src={project.image} alt={`${project.name} project`} />
          ) : (
            <span>{project.name}</span>
          )}
        </div>
      </section>

      <section className="project-detail-overview">
        <p className="section-label">THE PROJECT</p>
        <h2>A closer look at the work.</h2>
        <p>
          Explore the creative direction, visual identity and design
          decisions behind {project.name}.
        </p>
      </section>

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
