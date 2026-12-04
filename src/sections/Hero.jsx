
import { portfolio } from "../data/portfolio";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">

        <h1>
          <span className="hero-name">{portfolio.name}</span>
          <span className="hero-role">{portfolio.role}</span>
        </h1>

        <div className="hero-description">
          {portfolio.intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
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

        <nav
          className="hero-social"
          aria-label="Redes sociais e perfis profissionais"
        >
          {portfolio.social
            .filter((social) => social.url)
            .map((social) => (
              <a
                key={social.icon}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="hero-social-link"
              >
                <img
                  src={`${import.meta.env.BASE_URL}icons/${social.icon}.svg`}
                  alt=""
                  aria-hidden="true"
                />
              </a>
            ))}
        </nav>

      </div>

      <div className="hero-visual">
        <div className="visual-card">
          <div className="visual-center">
            {portfolio.profileImage ? (
              <img
                src={portfolio.profileImage}
                alt={`Fotografia de ${portfolio.name}`}
                className="profile-image"
              />
            ) : (
              <div className="visual-placeholder"></div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
