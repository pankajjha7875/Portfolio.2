import { usePortfolio } from "../context/PortfolioContext.jsx";
import { useScrollReveal } from "../hooks/useScrollReveal.js";

function ProjectMockup({ theme }) {
  if (theme === "wanderlust") {
    return (
      <div className="preview-mockup" aria-hidden="true">
        <div className="mockup-bar">
          <span />
          <span />
          <span />
          <small>wanderlust-project-bxy2.onrender.com</small>
        </div>
        <div className="mockup-body">
          <div className="mockup-hero-tile">
            <span className="mockup-pill">EJS Frontend + Express</span>
            <strong>Airbnb-Style Stays &amp; Listings</strong>
          </div>
          <div className="mockup-mini-grid">
            <div>
              <span />
              <small>Explore</small>
            </div>
            <div>
              <span />
              <small>Reviews</small>
            </div>
            <div>
              <span />
              <small>Auth</small>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "zerodha") {
    return (
      <div className="preview-mockup" aria-hidden="true">
        <div className="mockup-bar">
          <span />
          <span />
          <span />
          <small>zerodha-kite-clone</small>
        </div>
        <div className="mockup-body">
          <div className="chart-bars">
            <i style={{ height: "42%" }} />
            <i style={{ height: "68%" }} />
            <i style={{ height: "55%" }} />
            <i style={{ height: "85%" }} />
            <i style={{ height: "72%" }} />
            <i style={{ height: "94%" }} />
          </div>
          <div className="ticker-row">
            <span>NIFTY 50</span>
            <span className="up">+1.24%</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-mockup" aria-hidden="true">
      <div className="mockup-bar">
        <span />
        <span />
        <span />
        <small>amazon-storefront-clone</small>
      </div>
      <div className="mockup-body">
        <div className="search-strip">Search products, deals &amp; categories...</div>
        <div className="ecom-cards">
          <div />
          <div />
          <div />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onSelect }) {
  const { ref, revealed } = useScrollReveal();

  return (
    <article
      ref={ref}
      className={`card-surface project-card reveal ${
        project.featured ? "project-card--featured" : ""
      } ${revealed ? "revealed" : ""}`}
    >
      <div className="project-card__stage">
        <div className="project-card__badge-row">
          {project.liveUrl ? (
            <span className="live-badge">
              <span className="live-badge__dot" />
              {project.liveLabel}
            </span>
          ) : (
            <span className="stack-pill">{project.liveLabel}</span>
          )}
          <span className="project-num">{project.number}</span>
        </div>

        <ProjectMockup theme={project.theme} />
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">{project.subtitle}</div>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>

        <ul className="tech-tags">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-card__actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
            >
              <span>Visit Live App</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          )}
          <button
            type="button"
            className="btn btn--glass btn--sm"
            onClick={() => onSelect(project)}
          >
            {project.liveUrl ? "Architecture" : "Inspect Project"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Projects({ onSelectProject }) {
  const { portfolio } = usePortfolio();
  const headerReveal = useScrollReveal();

  return (
    <section id="projects" className="section">
      <div className="container">
        <div
          ref={headerReveal.ref}
          className={`section-header reveal ${headerReveal.revealed ? "revealed" : ""}`}
        >
          <div className="section-header__left">
            <span className="section-tag">03 // FEATURED WORK</span>
            <h2 className="section-title">Web Development Projects</h2>
            <p className="section-subtitle">
              Full-stack clones and deployed applications engineered to master modern web systems.
            </p>
          </div>
        </div>

        <div className="projects-grid">
          {portfolio.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
