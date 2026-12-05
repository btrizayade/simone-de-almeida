import { portfolio } from "../data/portfolio";
import "../styles/contacts.css";

function Contacts() {
  const socialLinks = portfolio.social.filter(
    (social) => social.url
  );

  return (
    <main
      className="contacts-page"
      id="main-content"
      tabIndex={-1}
    >
      <header className="contacts-header">
        <p className="contacts-eyebrow">
          CONTATO PROFISSIONAL
        </p>

        <h1>Contatos</h1>

        <p className="contacts-intro">
          Para informações profissionais, assuntos acadêmicos,
          colaborações e oportunidades de trabalho.
        </p>
      </header>

      <div className="contacts-content">
        <section
          className="contact-section"
          aria-labelledby="contact-email-heading"
        >
          <h2 id="contact-email-heading">
            E-mail
          </h2>

          <address>
            <a
              href={`mailto:${portfolio.email}`}
              className="contact-link"
            >
              {portfolio.email}
            </a>
          </address>
        </section>

        {socialLinks.length > 0 && (
          <section
            className="contact-section"
            aria-labelledby="contact-social-heading"
          >
            <h2 id="contact-social-heading">
              Redes sociais e perfis profissionais
            </h2>

            <ul className="contact-social-list">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    className="contact-link"
                    aria-label={
                      social.accessibleName ||
                      `Acessar ${social.name} de ${portfolio.name}`
                    }
                  >
                    <span className="contact-social-name">
                      {social.name}
                    </span>

                    {social.displayValue && (
                      <span className="contact-social-handle">
                        {social.displayValue}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}

export default Contacts;