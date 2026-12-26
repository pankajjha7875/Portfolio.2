import { usePortfolio } from "../context/PortfolioContext.jsx";
import { useScrollReveal } from "../hooks/useScrollReveal.js";

const MERN_PILLARS = [
  {
    letter: "M",
    title: "MongoDB",
    desc: "Schema design, Mongoose ODM, data relationships & CRUD pipelines."
  },
  {
    letter: "E",
    title: "Express.js",
    desc: "Modular routing, middleware, validation & RESTful controllers."
  },
  {
    letter: "R",
    title: "React & EJS",
    desc: "Interactive React hooks & components alongside EJS server templates."
  },
  {
    letter: "N",
    title: "Node.js",
    desc: "Asynchronous server runtime, APIs & live cloud deployment."
  }
];

function PillarCard({ pillar }) {
  const { ref, revealed } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`card-surface mini-card reveal ${revealed ? "revealed" : ""}`}
    >
      <span className="mini-card__num">{pillar.letter}</span>
      <h4>{pillar.title}</h4>
      <p>{pillar.desc}</p>
    </div>
  );
}

export default function About() {
  const { portfolio } = usePortfolio();
  const { profile } = portfolio;

  const headerReveal = useScrollReveal();
  const bioReveal = useScrollReveal();

  return (
    <section id="about" className="section">
      <div className="container">
        <div
          ref={headerReveal.ref}
          className={`section-header reveal ${headerReveal.revealed ? "revealed" : ""}`}
        >
          <div className="section-header__left">
            <span className="section-tag">01 // WHO I AM</span>
            <h2 className="section-title">Engineering Real-World Web Platforms</h2>
            <p className="section-subtitle">
              Combining academic foundations in Computer Applications with hands-on
              full-stack product building.
            </p>
          </div>
        </div>

        <div className="about__grid">
          <div className="about__stack-cards">
            {MERN_PILLARS.map((pillar) => (
              <PillarCard key={pillar.title} pillar={pillar} />
            ))}
          </div>

          <article
            ref={bioReveal.ref}
            className={`card-surface about__bio reveal ${
              bioReveal.revealed ? "revealed" : ""
            }`}
          >
            <h3>About {profile.name}</h3>
            <p>
              I&apos;m a <strong>{profile.education}</strong> passionate about building
              complete end-to-end web applications. My core focus is the{" "}
              <strong>Full-Stack MERN ecosystem</strong>—creating interactive React
              interfaces, structuring RESTful APIs with Express &amp; Node.js, and
              modeling data in MongoDB.
            </p>
            <p>
              To master real-world engineering workflows, I build full-scale clones and
              deployed products including <strong>Wanderlust (Airbnb Clone)</strong>{" "}
              with an <strong>EJS</strong> frontend, <strong>Zerodha Clone</strong>, and{" "}
              <strong>Amazon Clone</strong>.
            </p>
            <div className="about__highlights">
              {profile.highlights.map((item) => (
                <div key={item} className="highlight-item">
                  <span className="highlight-icon">&#9670;</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
