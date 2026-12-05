import { publicationSections } from "../data/publications";
import { portfolio } from "../data/portfolio";
import { curriculum } from "../data/curriculum";

import "../styles/publications.css";

function handleSectionNavigation(event, sectionId) {
  event.preventDefault();

  const section = document.getElementById(sectionId);

  if (!section) {
    return;
  }

  section.scrollIntoView({ block: "start" });
  section.focus({ preventScroll: true });
}

function PublicationItem({ publication }) {
  return (
    <li className="publication-item">
      <article>
        <time
          className="publication-year"
          dateTime={String(publication.year)}
        >
          {publication.year}
        </time>

        <h3 className="publication-title">
          {publication.title}
        </h3>

        <p className="publication-authors">
          <strong>Autores:</strong>{" "}
          {publication.authors.join("; ")}
        </p>

        {publication.journal && (
          <div className="publication-reference">
            <p>{publication.journal}</p>

            {publication.details && (
              <p>{publication.details}</p>
            )}
          </div>
        )}

        {publication.type && (
          <p className="publication-type">
            {publication.type}
          </p>
        )}

        {publication.doi && (
          <p className="publication-doi">
            DOI: {publication.doi}
          </p>
        )}

        {publication.fullTextUrl && (
          <a
            className="publication-link"
            href={publication.fullTextUrl}
            aria-label={`Consultar texto completo: ${publication.title}`}
          >
            Consultar texto completo
          </a>
        )}

        {publication.url && (
          <a
            className="publication-link"
            href={publication.url}
            aria-label={`Acessar DOI da publicação: ${publication.title}`}
          >
            Acessar DOI
          </a>
        )}
      </article>
    </li>
  );
}

function Publications() {
  return (
    <main
      className="publications-page"
      id="main-content"
      tabIndex={-1}
    >
      <header className="publications-header">
        <p className="publications-eyebrow">
          PRODUÇÃO ACADÊMICA
        </p>

        <h1>Publicações</h1>

        <p className="publications-intro">
          Produção científica e acadêmica de {portfolio.name}.
        </p>
      </header>

      <nav
        className="publications-navigation"
        aria-label="Categorias de publicações"
      >
        <ul>
          {publicationSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={(event) =>
                  handleSectionNavigation(event, section.id)
                }
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {publicationSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="publication-section"
          aria-labelledby={`${section.id}-heading`}
          tabIndex={-1}
        >
          <h2
            id={`${section.id}-heading`}
            className="publication-section-title"
          >
            {section.title}
          </h2>

          <ol className="publication-list">
            {section.publications.map((publication) => (
              <PublicationItem
                key={publication.id}
                publication={publication}
              />
            ))}
          </ol>
        </section>
      ))}

      <footer className="publications-footer">
        <p>
          Informações organizadas a partir do Currículo Lattes
          de {portfolio.name}, atualizado em{" "}
          <time dateTime={curriculum.lastUpdated.dateTime}>
            {curriculum.lastUpdated.label}
          </time>.
        </p>

        <a href={portfolio.lattesUrl}>
          Consultar Currículo Lattes de {portfolio.name}
        </a>
      </footer>
    </main>
  );
}

export default Publications;