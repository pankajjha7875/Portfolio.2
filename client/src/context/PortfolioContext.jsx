import { createContext, useContext, useEffect, useState } from "react";
import profilePhoto from "../assets/pankaj-jha.jpeg";

const FALLBACK_PORTFOLIO = {
  profile: {
    name: "Pankaj Jha",
    title: "Full-Stack MERN Developer",
    education: "BCA 2nd Year Student",
    location: "India",
    imageUrl: profilePhoto,
    summary:
      "I am Pankaj Jha, a BCA 2nd Year student building end-to-end web applications across the MERN Stack (MongoDB, Express.js, React, Node.js) and server-rendered EJS architectures.",
    highlights: [
      "Full-Stack MERN Architecture (MongoDB, Express.js, React, Node.js)",
      "Server-Side Rendering with EJS & MVC Routing",
      "Production Deployment on Cloud Platforms like Render"
    ],
    stats: [
      { value: "MERN", label: "Core Stack" },
      { value: "3", label: "Featured Web Clones" },
      { value: "BCA 2nd Yr", label: "Computer Applications" }
    ]
  },
  skills: [
    {
      id: "react",
      name: "React.js",
      category: "frontend",
      level: 88,
      badge: "Frontend",
      accent: "blue",
      description:
        "Components, props, hooks (useState, useEffect, useRef, useMemo, useContext), and interactive UIs."
    },
    {
      id: "ejs",
      name: "EJS",
      category: "frontend",
      level: 92,
      badge: "Templating",
      accent: "slate",
      description:
        "Dynamic server-side HTML templating, layouts, and partials powering Wanderlust's frontend."
    },
    {
      id: "javascript",
      name: "JavaScript (ES6+)",
      category: "frontend",
      level: 90,
      badge: "Language",
      accent: "blue",
      description:
        "Async/await, Fetch API, modular JS, DOM APIs, and client-side state patterns."
    },
    {
      id: "html-css",
      name: "HTML5 & CSS3",
      category: "frontend",
      level: 94,
      badge: "UI / 3D CSS",
      accent: "slate",
      description:
        "Semantic HTML, Flexbox, CSS Grid, responsive layouts, and CSS 3D transforms."
    },
    {
      id: "nodejs",
      name: "Node.js",
      category: "backend",
      level: 87,
      badge: "Runtime",
      accent: "blue",
      description:
        "Server runtime, REST APIs, file/stream handling, environment configuration, and npm tooling."
    },
    {
      id: "expressjs",
      name: "Express.js",
      category: "backend",
      level: 89,
      badge: "Framework",
      accent: "slate",
      description:
        "Modular routing, middleware pipelines, validation, sessions, and MVC controllers."
    },
    {
      id: "mongodb",
      name: "MongoDB & Mongoose",
      category: "database",
      level: 86,
      badge: "Database",
      accent: "blue",
      description:
        "NoSQL document modeling, schema validation, relationships, and Atlas cloud databases."
    },
    {
      id: "deploy",
      name: "Git & Render Deploy",
      category: "database",
      level: 85,
      badge: "Deployment",
      accent: "slate",
      description:
        "Version control workflows, environment variables, and full-stack live deployments on Render."
    }
  ],
  projects: [
    {
      id: "wanderlust",
      number: "01",
      name: "Wanderlust",
      subtitle: "Airbnb Clone • Full Deployment",
      category: "Full-Stack Web App",
      featured: true,
      liveUrl: "https://wanderlust-project-bxy2.onrender.com/",
      liveLabel: "Live Deployed on Render",
      summary:
        "A full-stack travel and stay marketplace inspired by Airbnb. Built using EJS for the dynamic frontend, Express.js & Node.js on the backend, and MongoDB for data persistence — fully deployed live on Render.",
      highlights: [
        "Frontend built using EJS templates, layouts, and reusable partials",
        "Express.js & Node.js backend following clean MVC architecture",
        "Full CRUD property listings, reviews, and validation workflows",
        "MongoDB integration and full production deployment on Render"
      ],
      stack: ["EJS Frontend", "Node.js", "Express.js", "MongoDB", "Render"],
      theme: "wanderlust"
    },
    {
      id: "zerodha",
      number: "02",
      name: "Zerodha Clone",
      subtitle: "Stock Trading Platform Clone",
      category: "Fintech / Web Development",
      featured: false,
      liveUrl: null,
      liveLabel: "Fintech UI & MERN",
      summary:
        "A responsive stock brokerage and trading platform web application inspired by Zerodha. Features clean Kite-style market watchlists, portfolio holdings overview, order flow UI, and MERN-stack structure.",
      highlights: [
        "Kite-inspired trading dashboard with watchlist and market metrics",
        "Portfolio holdings, positions overview, and order placement flow",
        "Component-driven React architecture paired with Node.js/Express APIs",
        "Clean visual hierarchy designed for fast trading workflows"
      ],
      stack: ["React", "Node.js", "Express.js", "MongoDB", "CSS3"],
      theme: "zerodha"
    },
    {
      id: "amazon",
      number: "03",
      name: "Amazon Clone",
      subtitle: "E-Commerce Storefront Clone",
      category: "E-Commerce / Web Development",
      featured: false,
      liveUrl: null,
      liveLabel: "E-Commerce Platform",
      summary:
        "An online shopping storefront modeled after Amazon. Built with structured product categories, responsive product grids, cart state management, pricing breakdowns, and intuitive navigation.",
      highlights: [
        "Multi-category storefront layout with search bar and product grids",
        "Interactive cart items, quantity management, and order totals",
        "Responsive layout adapting cleanly across desktop and mobile",
        "Designed for full-stack MERN integration with catalog endpoints"
      ],
      stack: ["HTML5 & CSS3", "JavaScript", "React", "MERN Stack"],
      theme: "amazon"
    }
  ]
};

const PortfolioContext = createContext(null);
const API_BASE_URL = String(import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(FALLBACK_PORTFOLIO);
  const [apiStatus, setApiStatus] = useState("connecting");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPortfolio() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/portfolio`, {
          signal: controller.signal
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setPortfolio({
          ...data,
          profile: {
            ...data.profile,
            imageUrl: profilePhoto
          }
        });
        setApiStatus("connected");
      } catch (err) {
        if (err.name !== "AbortError") {
          setApiStatus("fallback");
        }
      }
    }

    loadPortfolio();
    return () => controller.abort();
  }, []);

  return (
    <PortfolioContext.Provider value={{ portfolio, apiStatus, apiBaseUrl: API_BASE_URL }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
