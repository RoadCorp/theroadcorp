import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { PROJECTS } from "@/lib/projects";

// Logos are white, single-color versions of each project's own mark,
// derived from the project repositories.
const WWW = "www.";
const ROUTE_PAD = 2;

function displayHost(href: string) {
  const { hostname } = new URL(href);
  return hostname.startsWith(WWW) ? hostname.slice(WWW.length) : hostname;
}

export function ProjectList() {
  const routeCount = String(PROJECTS.length).padStart(ROUTE_PAD, "0");

  return (
    <section aria-labelledby="projects-heading" className="projects">
      <div className="projects-header">
        <h2 className="projects-heading" id="projects-heading">
          Projects
        </h2>
        <span aria-hidden="true" className="projects-count">
          <span className="projects-count-num">{routeCount}</span> routes
        </span>
      </div>
      <ul className="projects-list">
        {PROJECTS.map((project) => (
          <li key={project.href}>
            <a
              className="project"
              href={project.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span aria-hidden="true" className="project-route">
                {project.route}
              </span>
              <Image
                alt=""
                className="project-logo"
                height={40}
                src={project.logo}
                unoptimized
                width={40}
              />
              <span className="project-name">{project.name}</span>
              <span className="project-description">{project.description}</span>
              <span className="project-host">
                {displayHost(project.href)}
                <ArrowUpRight aria-hidden="true" className="project-arrow" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
