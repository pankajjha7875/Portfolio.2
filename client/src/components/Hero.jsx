import { usePortfolio } from "../context/PortfolioContext.jsx";
import { useScrollReveal } from "../hooks/useScrollReveal.js";

function MetricChip({ value, label }) {
  return (
    <div className="metric-chip">
      <span className="metric-chip__value">{value}</span>
      <span className="metric-chip__label">{label}</span>
    </div>
  );
}

export default function Hero() {
  const { portfolio, apiStatus } = usePortfolio();
  const { profile } = portfolio;

  const contentReveal = useScrollReveal();
  const visualReveal = useScrollReveal();

  return (
    <section id="hero" className="hero section">
      <div className="container hero__grid">
        <div
          ref={visualReveal.ref}
          className={`hero__visual reveal ${visualReveal.revealed ? "revealed" : ""}`}
        >
          <div className="intro-card card-surface">
            <div className="intro-card__topbar">
              <span className="intro-card__label">
                <span className="status-dot" />
                INTRO // DEVELOPER PROFILE
              </span>
              <span className="intro-card__tag">MERN</span>
            </div>

            <div className="intro-card__frame">
              <img
                src={profile.imageUrl}
                alt={`${profile.name} — ${profile.title}`}
                className="intro-card__img"
              />
              <div className="intro-card__overlay" />

              <div className="intro-card__caption">
                <div className="intro-card__caption-title">
                  <strong>{profile.name}</strong>
                  <span>{profile.education}</span>
                </div>
                <p>
                  Full-Stack MERN Developer building scalable React, Node.js,
                  Express, MongoDB &amp; EJS web applications.
                </p>
              </div>
            </div>

            <div className="intro-card__footer">
              <div className="intro-chip">
                <strong>Frontend</strong>
                <span>React &bull; EJS &bull; UI</span>
              </div>
              <div className="intro-chip">
                <strong>Backend</strong>
                <span>Node.js &bull; Express &bull; MongoDB</span>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={contentReveal.ref}
          className={`hero__content reveal ${contentReveal.revealed ? "revealed" : ""}`}
        >
          <div className="status-row">
            <div className="status-pill">
              <span className="status-dot" />
              <span>
                {profile.education} &bull; {profile.title}
              </span>
            </div>
            {apiStatus === "connected" && (
              <span className="api-pill">Node API: Live</span>
            )}
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
            <span className="hero__subtitle-line">
              Building Full-Stack MERN Web Applications
            </span>
          </h1>

          <p className="hero__description">{profile.summary}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>Explore Projects</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>

            <a
              href="https://wanderlust-project-bxy2.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--glass"
            >
              <span>Wanderlust Live</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          </div>

          <div className="hero__metrics">
            {profile.stats.map((stat) => (
              <MetricChip key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <span className="scroll-cue__mouse">
          <span />
        </span>
        <span>Scroll to Explore</span>
      </a>
    </section>
  );
}
