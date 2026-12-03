import { portfolio } from "../data/portfolio";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">

        <p className="eyebrow">
          <span className="status-dot"></span>
          PORTFÓLIO PROFISSIONAL
        </p>

        <h1>
          <span className="hero-name">{portfolio.name}.</span>
          <em>{portfolio.role}</em>
        </h1>

        <p className="hero-description">
          {portfolio.intro}
        </p>

        <div className="hero-footer">
          <span>{portfolio.location}</span>

          <span className="hero-focus">
            Foco: {portfolio.currentFocus}
          </span>
        </div>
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
              <div className="visual-placeholder">
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;