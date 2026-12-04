
import { projects } from "../data/projects";
import "../styles/projects.css";

function ProjectCard({ project }) {
  return (
    <article className="project-item">
      <header className="project-heading">
        <p className="project-institution">
          {project.institution}
        </p>

        <h2 className="project-title">
          {project.title}
        </h2>

        <p className="project-category">
          {project.category}
        </p>
      </header>

      <section
        className="project-block"
        aria-labelledby={`${project.id}-summary`}
      >
        <h3 id={`${project.id}-summary`}>
          Sobre o projeto
        </h3>

        <p>{project.summary}</p>
      </section>

      <section
        className="project-block"
        aria-labelledby={`${project.id}-objective`}
      >
        <h3 id={`${project.id}-objective`}>
          Objetivo
        </h3>

        <p>{project.objective}</p>
      </section>

      <section
        className="project-block"
        aria-labelledby={`${project.id}-development`}
      >
        <h3 id={`${project.id}-development`}>
          Desenvolvimento
        </h3>

        <ul className="project-development-list">
          {project.development.map((step, index) => (
            <li key={index}>{step}</li>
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
        <h3 id={`${project.id}-outcomes`}>
          Resultados descritos no relato
        </h3>

        <p>{project.outcomes}</p>
      </section>

      <section
        className="project-block"
        aria-labelledby={`${project.id}-team`}
      >
        <h3 id={`${project.id}-team`}>
          Autoria
        </h3>

        <ul className="project-authors">
          {project.authors.map((author) => (
            <li key={author}>{author}</li>
          ))}
        </ul>

        <p className="project-participation">
          Simone de Almeida figura entre as quatro autoras
          do trabalho, vinculado à Universidade Federal
          de Sergipe.
        </p>
      </section>

      <section
        className="project-block"
        aria-labelledby={`${project.id}-presentations`}
      >
        <h3 id={`${project.id}-presentations`}>
          Apresentações de trabalho relacionadas
        </h3>

        <ul className="project-presentations">
          {project.relatedPresentations.map((presentation, index) => (
            <li key={index}>
              <p>{presentation.title}</p>

              <p className="project-presentation-meta">
                {presentation.year} · {presentation.type}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="project-publication"
        aria-labelledby={`${project.id}-publication`}
      >
        <h3 id={`${project.id}-publication`}>
          Publicação científica relacionada
        </h3>

        <p className="project-publication-title">
          {project.publication.title}
        </p>

        <p className="project-publication-reference">
          {project.publication.journal},
          {" "}v. {project.publication.volume},
          {" "}n. {project.publication.issue},
          {" "}p. {project.publication.pages},
          {" "}{project.publication.year}.
        </p>

        <p className="project-doi">
          DOI: {project.publication.doi}
        </p>

        <div className="project-links">
          <a
            href={project.publication.articleUrl}
            aria-label={`Consultar o artigo completo: ${project.publication.title}`}
          >
            Consultar artigo completo
          </a>

          <a href={project.publication.url}>
            Acessar DOI
          </a>
        </div>
      </section>
    </article>
  );
}

function Projects() {
  return (
    <main className="projects-page" id="main-content">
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

        <a href="https://lattes.cnpq.br/3505565550800728">
          Consultar Currículo Lattes de Simone de Almeida
        </a>
      </footer>
    </main>
  );
}

export default Projects;
