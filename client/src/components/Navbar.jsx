import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar__inner">
        <a href="#hero" className="brand" aria-label="Pankaj Jha Home">
          <span className="brand__badge" aria-hidden="true">
            PJ
          </span>
          <span>
            PANKAJ<span className="accent-blue">.DEV</span>
          </span>
        </a>

        <nav
          id="nav-links"
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Primary Navigation"
        >
          <a href="#about" className="nav-link" onClick={closeMenu}>
            About
          </a>
          <a href="#skills" className="nav-link" onClick={closeMenu}>
            MERN Stack
          </a>
          <a href="#projects" className="nav-link" onClick={closeMenu}>
            Projects
          </a>
          <a href="#contact" className="nav-link nav-link--cta" onClick={closeMenu}>
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
