import { mediaItems } from "../data/media";
import "../styles/media.css";

function MediaCard({ item }) {
  return (
    <li className="media-item">
      <article>
        <div className="media-metadata">
          <span className="media-publisher">
            {item.publisher}
          </span>

          <time dateTime={item.date}>
            {item.dateLabel}
          </time>
        </div>

        <h3 className="media-title">
          {item.title}
        </h3>

        <p className="media-description">
          {item.description}
        </p>

        <a
          className="media-link"
          href={item.url}
          aria-label={`Ler reportagem: ${item.title}`}
        >
          Ler reportagem no {item.publisherShort || item.publisher}
        </a>

        {item.related?.length > 0 && (
          <section
            className="media-related"
            aria-labelledby={`${item.id}-related-heading`}
          >
            <h4 id={`${item.id}-related-heading`}>
              Materiais relacionados
            </h4>

            <ul>
              {item.related.map((resource) => (
                <li key={resource.id}>
                  <span className="media-format">
                    {resource.format}
                  </span>

                  <a
                    href={resource.url}
                    className="media-related-link"
                  >
                    {resource.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </li>
  );
}

function Media() {
  return (
    <main
      className="media-page"
      id="main-content"
      tabIndex={-1}
    >
      <header className="media-header">
        <p className="media-eyebrow">
          IMPRENSA E COMUNICAÇÃO
        </p>

        <h1>Mídia</h1>

        <p className="media-intro">
          Reportagens sobre
          a trajetória acadêmica e profissional de Simone.
        </p>
      </header>

      <section
        className="media-section"
        aria-labelledby="media-coverage-heading"
      >
        <h2 id="media-coverage-heading">
          Reportagens
        </h2>

        <ol className="media-list">
          {mediaItems.map((item) => (
            <MediaCard
              key={item.id}
              item={item}
            />
          ))}
        </ol>
      </section>

      <footer className="media-footer">
        <p>
          Esta página reúne conteúdos publicados por veículos
          de comunicação e instituições externas.
        </p>
      </footer>
    </main>
  );
}

export default Media;