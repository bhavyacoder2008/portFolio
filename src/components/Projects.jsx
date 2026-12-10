import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="container section" id="work">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A few things I've built</p>
          <h2>
            Selected work<span>.</span>
          </h2>
        </div>
        <p>
          Ideas made tangible.
          <br />
          Always learning along the way.
        </p>
      </div>
      {projects.map((project) => (
        <article
          className={`project project-${project.id}`}
          id={project.id}
          key={project.id}
        >
          <a
            className="project-image"
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${project.name}`}
          >
            <img
              src={project.image}
              alt={`${project.name} website screenshot`}
              loading="lazy"
            />
            <span className="image-action" aria-hidden="true">
              ↗
            </span>
          </a>
          <div className="project-copy">
            <p className="eyebrow">{project.category}</p>
            <h3>{project.name}</h3>
            <p className="project-summary">{project.summary}</p>
            <p className="project-description">{project.description}</p>
            <ul className="stack-list" aria-label="Technologies">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <a
              className="text-link"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              Visit live site ↗
            </a>
            {project.id === "vortex" && (
              <p className="project-note">
                The demo may take a moment to wake up on Render.
              </p>
            )}
          </div>
        </article>
      ))}
      <div className="portfolio-note">
        <span aria-hidden="true">&lt;/&gt;</span>
        <div>
          <h3>This corner of the internet</h3>
          <p>
            My personal portfolio. Built with React, Tailwind CSS, and attention
            to the little things.
          </p>
        </div>
        <small>You're here</small>
      </div>
    </section>
  );
}
