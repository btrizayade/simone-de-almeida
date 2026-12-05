
import { mastersResearch } from "../data/masters";

import "../styles/masters.css";

function ResearchMetadata({ research }) {
  const items = [
    {
      label: "Instituição",
      value: research.institution,
    },
    {
      label: "Programa",
      value: research.program,
    },
    {
      label: "Titulação",
      value: research.degree,
    },
    {
      label: "Orientador",
      value: research.advisor,
    },
    {
      label: "Coorientadora",
      value: research.coAdvisor,
    },
    {
      label: "Situação",
      value: research.status,
    },
  ];

  return (
    <dl className="masters-metadata">
      {items.map((item) => (
        <div key={item.label} className="masters-metadata-item">
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Masters() {
  const research = mastersResearch;

  return (
    <main
      className="masters-page"
      id="main-content"
      tabIndex={-1}
    >
      {/* PAGE HEADER */}

      <header className="masters-header">
        <p className="masters-eyebrow">
          PESQUISA ACADÊMICA E INOVAÇÃO EM SAÚDE
        </p>

        <h1>Mestrado</h1>

        <p className="masters-intro">
          Pesquisa sobre acessibilidade digital, inclusão de
          profissionais com deficiência visual e inovação
          tecnológica nos ambientes hospitalares.
        </p>
      </header>

      {/* RESEARCH IDENTIFICATION */}

      <section
        className="masters-research"
        aria-labelledby="masters-research-title"
      >
        <p className="masters-section-label">
          PESQUISA DE {research.researcher.toUpperCase()}
        </p>

        <h2 id="masters-research-title">
          {research.technologyTitle}
        </h2>

        <div className="masters-academic-title">
          <h3>Título acadêmico registrado no Lattes</h3>

          <p>{research.academicTitle}</p>
        </div>

        <ResearchMetadata research={research} />

        <a
          className="masters-source-link"
          href={research.lattesUrl}
        >
          Consultar Currículo Lattes
        </a>
      </section>

      {/* RESEARCH PROBLEM */}

      <section
        className="masters-section"
        aria-labelledby="masters-problem-title"
      >
        <p className="masters-section-label">
          CONTEXTO DA INVESTIGAÇÃO
        </p>

        <h2 id="masters-problem-title">
          {research.problem.title}
        </h2>

        <p>{research.problem.description}</p>

        <ul className="masters-list">
          {research.problem.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </section>

      {/* TECHNOLOGICAL SOLUTION */}

      <section
        className="masters-section"
        aria-labelledby="masters-solution-title"
      >
        <p className="masters-section-label">
          PROPOSTA TECNOLÓGICA
        </p>

        <h2 id="masters-solution-title">
          A solução proposta
        </h2>

        <p>{research.solution.description}</p>

        <p>{research.solution.purpose}</p>

        <div className="masters-feature-list">
          {research.solution.differentiators.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        {research.solution.references && (
          <p className="masters-method-note">
            {research.solution.references}
          </p>
        )}
      </section>

      {/* METHODOLOGY */}

      <section
        className="masters-section"
        aria-labelledby="masters-methodology-title"
      >
        <p className="masters-section-label">
          ABORDAGEM METODOLÓGICA
        </p>

        <h2 id="masters-methodology-title">
          Desenvolvimento da pesquisa
        </h2>

        <h3 className="masters-method-name">
          {research.methodology.name}
        </h3>

        <p>{research.methodology.description}</p>
      </section>

      {/* COMPLETED STEPS */}

      <section
        className="masters-section"
        aria-labelledby="masters-completed-title"
      >
        <h2 id="masters-completed-title">
          Etapas concluídas
        </h2>

        <ul className="masters-progress-list">
          {research.completedSteps.map((step) => (
            <li key={step.title}>
              <article>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </li>
          ))}
        </ul>

        {/* INSTITUTIONAL DATA */}

        <div className="masters-data">
          <h3>Dados do mapeamento institucional</h3>

          <dl className="masters-data-grid">
            {research.institutionalData.map((item) => (
              <div key={`${item.value}-${item.label}`}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>

          <p className="masters-data-note">
            Valores reproduzidos conforme o material de
            apresentação da pesquisa.
          </p>
        </div>
      </section>

      {/* NEXT STEPS */}

      <section
        className="masters-section"
        aria-labelledby="masters-next-title"
      >
        <p className="masters-section-label">
          CONTINUIDADE DA PESQUISA
        </p>

        <h2 id="masters-next-title">
          Próximas etapas
        </h2>

        <p>
          O material de apresentação identifica as seguintes
          atividades como etapas previstas para a continuidade
          do desenvolvimento e da validação do protocolo.
        </p>

        <ol className="masters-next-list">
          {research.nextSteps.map((step) => (
            <li key={step.title}>
              <article>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      {/* APPLICATIONS */}

      <section
        className="masters-section"
        aria-labelledby="masters-applications-title"
      >
        <p className="masters-section-label">
          CONTRIBUIÇÕES ESPERADAS
        </p>

        <h2 id="masters-applications-title">
          Aplicações e impactos esperados
        </h2>

        <div className="masters-feature-list">
          {research.applications.map((application) => (
            <article key={application.title}>
              <h3>{application.title}</h3>

              <p>{application.description}</p>

              {application.references?.length > 0 && (
                <ul className="masters-reference-list">
                  {application.references.map((reference) => (
                    <li key={reference.url}>
                      <a href={reference.url}>
                        {reference.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* PARTNERSHIPS */}

      <section
        className="masters-section"
        aria-labelledby="masters-partnerships-title"
      >
        <p className="masters-section-label">
          COOPERAÇÃO E TRANSFERÊNCIA TECNOLÓGICA
        </p>

        <h2 id="masters-partnerships-title">
          Parcerias e colaboração
        </h2>

        <p>
          Para avançar nas etapas de validação em ambiente
          operacional e transferência tecnológica, a
          apresentação identifica possibilidades de
          colaboração com:
        </p>

        <ul className="masters-list">
          {research.partnerships.map((partner) => (
            <li key={partner.title}>
              <strong>{partner.title}:</strong>{" "}
              {partner.description}
            </li>
          ))}
        </ul>
      </section>

      {/* FOOTER */}

      <footer className="masters-footer">
        <p>{research.sourceNote}</p>

        <a href={research.lattesUrl}>
          Consultar Currículo Lattes de Simone de Almeida
        </a>
      </footer>
    </main>
  );
}

export default Masters;
