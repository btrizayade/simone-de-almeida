
import { publicationSections } from "../data/publications";
import "../styles/publications.css";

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
            <p>{publication.details}</p>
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

        {publication.url && (
          <a
            className="publication-link"
            href={publication.url}
            aria-label={`Acessar o artigo: ${publication.title}`}
          >
            Acessar publicação
            <span aria-hidden="true"> ↗</span>
          </a>
        )}
      </article>
    </li>
  );
}

function Publications() {
  return (
    <main className="publications-page" id="main-content">
      <header className="publications-header">
        <p className="publications-eyebrow">
          PRODUÇÃO ACADÊMICA
        </p>

        <h1>Publicações</h1>

        <p className="publications-intro">
          Produção científica e acadêmica de Simone de Almeida.
        </p>
      </header>

      <nav
        className="publications-navigation"
        aria-label="Categorias de publicações"
      >
        <ul>
          {publicationSections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>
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
          de Simone de Almeida, atualizado em 07/08/2026.
        </p>

        <a href="https://lattes.cnpq.br/3505565550800728">
          Consultar Currículo Lattes de Simone de Almeida
        </a>
      </footer>
    </main>
  );
}

export default Publications;
