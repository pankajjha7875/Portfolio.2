export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          &copy; {new Date().getFullYear()} <strong>Pankaj Jha</strong> &bull; BCA 2nd
          Year &bull; React + Node.js Full-Stack Portfolio
        </p>
        <div className="footer__links">
          <a href="#hero">Top</a>
          <a href="#projects">Projects</a>
          <a
            href="https://wanderlust-project-bxy2.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Wanderlust Live
          </a>
        </div>
      </div>
    </footer>
  );
}
