import { useMemo, useState } from "react";
import { usePortfolio } from "../context/PortfolioContext.jsx";
import { useScrollReveal } from "../hooks/useScrollReveal.js";

const CATEGORIES = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend & Templating" },
  { id: "backend", label: "Backend & APIs" },
  { id: "database", label: "Database & Deployment" }
];

function SkillCard({ skill }) {
  return (
    <div className="card-surface skill-card">
      <div className="skill-card__head">
        <span className={`skill-badge skill-badge--${skill.accent}`}>
          {skill.name}
        </span>
        <span className="skill-level">{skill.badge}</span>
      </div>
      <p>{skill.description}</p>
      <div className="skill-bar" aria-label={`${skill.name} proficiency ${skill.level}%`}>
        <span style={{ width: `${skill.level}%` }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const { portfolio } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState("all");
  const headerReveal = useScrollReveal();

  const filteredSkills = useMemo(() => {
    if (activeCategory === "all") return portfolio.skills;
    return portfolio.skills.filter((skill) => skill.category === activeCategory);
  }, [portfolio.skills, activeCategory]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div
          ref={headerReveal.ref}
          className={`section-header reveal ${headerReveal.revealed ? "revealed" : ""}`}
        >
          <div className="section-header__left">
            <span className="section-tag">02 // TECH ARSENAL</span>
            <h2 className="section-title">Full-Stack MERN &amp; Web Stack</h2>
            <p className="section-subtitle">
              Filtered dynamically with React <code>useState</code> and <code>useMemo</code>{" "}
              from data served by the Node.js Express API.
            </p>
          </div>
        </div>

        <div className="skills-toolbar" role="tablist" aria-label="Skill categories">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`filter-btn ${activeCategory === category.id ? "active" : ""}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
