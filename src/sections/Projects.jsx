import { projects } from "../data/projects";
import { publicationSections } from "../data/publications";
import { portfolio } from "../data/portfolio";

import "../styles/projects.css";

const publicationsById = new Map(
  publicationSections
    .flatMap((section) => section.publications)
    .map((publication) => [publication.id, publication])
);

function ProjectCard({ project }) {
  const publication = publicationsById.get(project.publicationId);

  const relatedPresentations = (project.relatedPresentationIds ?? [])
    .map((id) => publicationsById.get(id))
    .filter(Boolean);

  return (
    <article className="project-item">
      <header className="project-heading">
        <p className="project-institution">
          {project.institution}
        </p>

        <h3 className="project-title">
          {project.title}
        </h3>

        <p className="project-category">
          {project.category}
        </p>
      </header>

      <section
        className="project-block"
        aria-labelledby={`${project.id}-summary`}
      >
        <h4 id={`${project.id}-summary`}>
          Sobre o projeto
        </h4>

        <p>{project.summary}</p>
      </section>

      <section
        className="project-block"
        aria-labelledby={`${project.id}-objective`}
      >
        <h4 id={`${project.id}-objective`}>
          Objetivo
        </h4>

        <p>{project.objective}</p>
      </section>

      <section
        className="project-block"
        aria-labelledby={`${project.id}-development`}
      >
        <h4 id={`${project.id}-development`}>
          Desenvolvimento
        </h4>

        <ul className="project-development-list">
          {project.developmentSteps.map((step) => (
            <li key={step.id}>
              {step.description}
            </li>
          ))}
        </ul>

        <p className="project-materials">
          {project.materials}
        </p>
      </section>

      <section
        className="project-block"
        aria-labelledby={`${project.id}-outcomes`}
      >
        <h4 id={`${project.id}-outcomes`}>
          Resultados descritos no relato
        </h4>

        <p>{project.outcomes}</p>
      </section>

      {publication?.authors?.length > 0 && (
        <section
          className="project-block"
          aria-labelledby={`${project.id}-team`}
        >
          <h4 id={`${project.id}-team`}>
            Autoria
          </h4>

          <ul className="project-authors">
            {publication.authors.map((author) => (
              <li key={author}>{author}</li>
            ))}
          </ul>

          {publication.authors.includes(portfolio.name) && (
            <p className="project-participation">
              {portfolio.name} integra a autoria da publicação
              vinculada a este projeto.
            </p>
          )}
        </section>
      )}

      {relatedPresentations.length > 0 && (
        <section
          className="project-block"
          aria-labelledby={`${project.id}-presentations`}
        >
          <h4 id={`${project.id}-presentations`}>
            Apresentações de trabalho relacionadas
          </h4>

          <ul className="project-presentations">
            {relatedPresentations.map((presentation) => (
              <li key={presentation.id}>
                <p>{presentation.title}</p>

                <p className="project-presentation-meta">
                  <time dateTime={String(presentation.year)}>
                    {presentation.year}
                  </time>
                  {" · "}
                  {presentation.type}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {publication && (
        <section
          className="project-publication"
          aria-labelledby={`${project.id}-publication`}
        >
          <h4 id={`${project.id}-publication`}>
            Publicação científica relacionada
          </h4>

          <p className="project-publication-title">
            {publication.title}
          </p>

          <p className="project-publication-reference">
            {publication.journal},
            {" "}{publication.details},
            {" "}{publication.year}.
          </p>

          {publication.doi && (
            <p className="project-doi">
              DOI: {publication.doi}
            </p>
          )}

          <div className="project-links">
            {publication.fullTextUrl && (
              <a
                href={publication.fullTextUrl}
                aria-label={`Consultar o artigo completo: ${publication.title}`}
              >
                Consultar artigo completo
              </a>
            )}

            {publication.url && (
              <a
                href={publication.url}
                aria-label={`Acessar DOI da publicação: ${publication.title}`}
              >
                Acessar DOI
              </a>
            )}
          </div>
        </section>
      )}
    </article>
  );
}

function Projects() {
  return (
    <main
      className="projects-page"
      id="main-content"
      tabIndex={-1}
    >
      <header className="projects-header">
        <p className="projects-eyebrow">
          SELEÇÃO DE PROJETOS
        </p>

        <h1>Projetos</h1>

        <p className="projects-intro">
          Iniciativas acadêmicas e experiências relacionadas
          à acessibilidade, inclusão e saúde.
        </p>
      </header>

      <section
        className="projects-section"
        aria-labelledby="projects-section-title"
      >
        <h2 id="projects-section-title">
          Pesquisa e desenvolvimento
        </h2>

        <ul className="projects-list">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <footer className="projects-footer">
        <p>
          Informações organizadas com base no artigo
          científico e nos registros do Currículo Lattes.
        </p>

        <a href={portfolio.lattesUrl}>
          Consultar Currículo Lattes de {portfolio.name}
        </a>
      </footer>
    </main>
  );
}

export default Projects;