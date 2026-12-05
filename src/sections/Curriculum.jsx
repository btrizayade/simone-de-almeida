
import { Link } from "react-router";

import { curriculum } from "../data/curriculum";
import { publicationSections } from "../data/publications";

import "../styles/curriculum.css";

function SectionHeading({ eyebrow, title, id }) {
  return (
    <header className="curriculum-section-header">
      {eyebrow && <p className="curriculum-eyebrow">{eyebrow}</p>}

      <h2 id={id}>{title}</h2>
    </header>
  );
}

function handleSectionNavigation(event, sectionId) {
  event.preventDefault();

  const section = document.getElementById(sectionId);

  if (!section) {
    return;
  }

  section.scrollIntoView({ block: "start" });
  section.focus({ preventScroll: true });
}

function Curriculum() {
  const articleCount =
    publicationSections.find(
      (section) => section.id === "artigos-periodicos"
    )?.publications.length ?? 0;

  const presentationCount =
    publicationSections.find(
      (section) => section.id === "apresentacoes-trabalho"
    )?.publications.length ?? 0;

  const navigationSections = [
    { id: "formacao", label: "Formação acadêmica" },
    { id: "formacao-complementar", label: "Formação complementar" },
    { id: "experiencia", label: "Atuação profissional" },
    { id: "areas", label: "Áreas de atuação" },
    { id: "producao", label: "Produção acadêmica" },
    { id: "eventos", label: "Eventos" },
  ];

  return (
    <main className="curriculum-page" id="main-content" tabIndex={-1}>
      <header className="curriculum-header">
        <p className="curriculum-eyebrow">
          TRAJETÓRIA PROFISSIONAL E ACADÊMICA
        </p>

        <h1>Currículo</h1>

        <p className="curriculum-name">{curriculum.name}</p>

        <p className="curriculum-profession">
          {curriculum.professionalTitle}
        </p>

        <p className="curriculum-summary">{curriculum.summary}</p>

        <p className="curriculum-registration">
          Registro profissional: {curriculum.registration}
        </p>

        <a className="curriculum-lattes-link" href={curriculum.lattesUrl}>
          Consultar currículo completo na Plataforma Lattes
        </a>
      </header>

      <nav
        className="curriculum-navigation"
        aria-label="Seções do currículo"
      >
        <ul>
          {navigationSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={(event) =>
                  handleSectionNavigation(event, section.id)
                }
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* FORMAÇÃO ACADÊMICA */}

      <section
        className="curriculum-section"
        id="formacao"
        aria-labelledby="formation-heading"
        tabIndex={-1}
      >
        <SectionHeading
          eyebrow="FORMAÇÃO"
          title="Formação acadêmica e titulação"
          id="formation-heading"
        />

        <ol className="curriculum-timeline">
          {curriculum.education.map((item, index) => (
            <li key={`${item.period}-${item.title}-${index}`}>
              <article className="curriculum-entry">
                <p className="curriculum-period">{item.period}</p>

                <h3>{item.title}</h3>

                <p className="curriculum-institution">
                  {item.institution}
                </p>

                {item.workload && (
                  <p className="curriculum-detail">
                    Carga horária: {item.workload}
                  </p>
                )}

                {item.details && (
                  <p className="curriculum-detail">
                    {item.details}
                  </p>
                )}

                {item.advisor && (
                  <p className="curriculum-detail">
                    <strong>Orientador(a):</strong> {item.advisor}
                  </p>
                )}

                {item.keywords?.length > 0 && (
                  <div className="curriculum-keywords">
                    <strong>Palavras-chave:</strong>

                    <ul>
                      {item.keywords.map((keyword) => (
                        <li key={keyword}>{keyword}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </section>

      {/* FORMAÇÃO COMPLEMENTAR */}

      <section
        className="curriculum-section"
        id="formacao-complementar"
        aria-labelledby="complementary-heading"
        tabIndex={-1}
      >
        <SectionHeading
          eyebrow="APERFEIÇOAMENTO"
          title="Formação complementar"
          id="complementary-heading"
        />

        <details className="curriculum-disclosure">
          <summary>
            Consultar os {curriculum.complementaryTraining.length} registros
            de formação complementar
          </summary>

          <ul className="curriculum-record-list">
            {curriculum.complementaryTraining.map((item, index) => (
              <li key={`${item.period}-${item.title}-${index}`}>
                <article className="curriculum-entry">
                  <p className="curriculum-period">{item.period}</p>

                  <h3>{item.title}</h3>

                  <p className="curriculum-institution">
                    {item.institution}
                  </p>

                  {item.workload && (
                    <p className="curriculum-detail">
                      Carga horária: {item.workload}
                    </p>
                  )}

                  {item.note && (
                    <p className="curriculum-source-note">{item.note}</p>
                  )}
                </article>
              </li>
            ))}
          </ul>
        </details>
      </section>

      {/* EXPERIÊNCIA PROFISSIONAL */}

      <section
        className="curriculum-section"
        id="experiencia"
        aria-labelledby="experience-heading"
        tabIndex={-1}
      >
        <SectionHeading
          eyebrow="TRAJETÓRIA PROFISSIONAL"
          title="Atuação profissional"
          id="experience-heading"
        />

        <div className="curriculum-experience-list">
          {curriculum.professionalExperience.map((experience) => (
            <article
              className="curriculum-experience"
              key={experience.institution}
            >
              <h3>{experience.institution}</h3>

              <ul>
                {experience.roles.map((role, index) => (
                  <li key={`${role.period}-${role.title}-${index}`}>
                    <p className="curriculum-period">{role.period}</p>

                    <h4>{role.title}</h4>

                    {role.employment && (
                      <p className="curriculum-detail">
                        Vínculo: {role.employment}
                      </p>
                    )}

                    {role.workload && (
                      <p className="curriculum-detail">
                        Carga horária: {role.workload}h
                      </p>
                    )}

                    {role.description && (
                      <p className="curriculum-experience-description">
                        {role.description}
                      </p>
                    )}

                    {role.note && (
                      <p className="curriculum-source-note">{role.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ÁREAS DE ATUAÇÃO */}

      <section
        className="curriculum-section"
        id="areas"
        aria-labelledby="areas-heading"
        tabIndex={-1}
      >
        <SectionHeading
          eyebrow="CAMPOS DE ATUAÇÃO"
          title="Áreas de atuação"
          id="areas-heading"
        />

        <div className="curriculum-area-group">
          <h3>Áreas de atuação registradas no Lattes</h3>

          <ul className="curriculum-area-list">
            {curriculum.areasOfActivity.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>

        <div className="curriculum-area-group">
          <h3>Áreas de afinidade</h3>

          <ul className="curriculum-area-list">
            {curriculum.areasOfAffinity.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRODUÇÃO ACADÊMICA */}

      <section
        className="curriculum-section"
        id="producao"
        aria-labelledby="production-heading"
        tabIndex={-1}
      >
        <SectionHeading
          eyebrow="PESQUISA E PRODUÇÃO"
          title="Produção acadêmica"
          id="production-heading"
        />

        <p className="curriculum-production-intro">
          Artigos completos publicados em periódicos e apresentações de
          trabalho em congressos.
        </p>

        <dl className="curriculum-production-summary">
          <div>
            <dt>Artigos completos em periódicos</dt>
            <dd>{articleCount}</dd>
          </div>

          <div>
            <dt>Apresentações de trabalho</dt>
            <dd>{presentationCount}</dd>
          </div>
        </dl>

        <Link className="curriculum-internal-link" to="/publicacoes">
          Consultar publicações e trabalhos acadêmicos
        </Link>
      </section>

      {/* EVENTOS */}

      <section
        className="curriculum-section"
        id="eventos"
        aria-labelledby="events-heading"
        tabIndex={-1}
      >
        <SectionHeading
          eyebrow="PARTICIPAÇÃO ACADÊMICA"
          title="Eventos"
          id="events-heading"
        />

        <details className="curriculum-disclosure">
          <summary>
            Consultar os {curriculum.events.length} registros de eventos
          </summary>

          <ul className="curriculum-record-list">
            {curriculum.events.map((event, index) => (
              <li key={`${event.year}-${event.title}-${index}`}>
                <article className="curriculum-event">
                  <p className="curriculum-period">
                    <time dateTime={String(event.year)}>{event.year}</time>
                  </p>

                  <h3>{event.title}</h3>

                  <p className="curriculum-detail">
                    Categoria registrada: {event.type}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </details>
      </section>

      <footer className="curriculum-footer">
        <p>
          Informações organizadas a partir do Currículo Lattes de Simone de
          Almeida.
        </p>

        <p>
        Currículo atualizado em:{" "}
        <time dateTime={curriculum.lastUpdated.dateTime}>
            {curriculum.lastUpdated.label}
        </time>
        </p>

        <a href={curriculum.lattesUrl}>
          Consultar versão original na Plataforma Lattes
        </a>
      </footer>
    </main>
  );
}

export default Curriculum;
