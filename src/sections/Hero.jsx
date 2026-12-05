import { portfolio } from "../data/portfolio";

function Hero() {
  const socialLinks = portfolio.social.filter(
    (social) => social.url
  );

  return (
    <section
      className="hero"
      id="inicio"
      aria-labelledby="hero-title"
    >
      <div className="hero-content">
        <h1 id="hero-title">
          <span className="hero-name">
            {portfolio.name}
          </span>

          <span className="hero-role">
            {portfolio.professionalTitle}
          </span>
        </h1>

        <div className="hero-description">
          {portfolio.intro.map((paragraph) => (
            <p key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>

        <section
          className="hero-interests"
          aria-labelledby="hero-interests-title"
        >
          <h2 id="hero-interests-title">
            Interesses
          </h2>

          <ul className="hero-interest-list">
            {portfolio.interests.map((interest) => (
              <li key={interest}>
                {interest}
              </li>
            ))}
          </ul>
        </section>

        {socialLinks.length > 0 && (
          <nav
            className="hero-social"
            aria-label="Perfis profissionais"
          >
            <ul className="hero-social-list">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    aria-label={
                      social.accessibleName ||
                      `Acessar ${social.name} de ${portfolio.name}`
                    }
                    className="hero-social-link"
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}icons/${social.icon}.svg`}
                      alt=""
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      <figure className="hero-visual">
        {portfolio.profileImage ? (
          <img
            src={portfolio.profileImage}
            alt={`Retrato de ${portfolio.name}`}
            className="profile-image"
          />
        ) : (
          <div className="hero-image-fallback">
            Fotografia de {portfolio.name} não disponível.
          </div>
        )}
      </figure>
    </section>
  );
}

export default Hero;