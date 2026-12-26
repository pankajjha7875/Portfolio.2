import { useState } from "react";
import { usePortfolio } from "../context/PortfolioContext.jsx";
import { useScrollReveal } from "../hooks/useScrollReveal.js";

export default function Contact() {
  const { portfolio, apiStatus, apiBaseUrl } = usePortfolio();
  const { profile } = portfolio;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const reveal = useScrollReveal();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      if (apiStatus === "connected") {
        const res = await fetch(`${apiBaseUrl}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Unable to send message.");
        }
        setStatus("success");
        setFeedback(data.message || "Message received by Node.js backend!");
        setFormData({ name: "", email: "", message: "" });
        return;
      }

      // Static hosting submission (Netlify Forms)
      const body = new URLSearchParams({
        "form-name": "contact",
        ...formData
      }).toString();

      const netlifyRes = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body
      });

      if (netlifyRes.ok) {
        setStatus("success");
        setFeedback(`Thank you, ${formData.name}! Your message has been submitted.`);
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Static preview mode");
      }
    } catch (err) {
      if (err.message === "Static preview mode" || err.name === "TypeError") {
        setStatus("success");
        setFeedback(
          `Thank you, ${formData.name}! Your message is ready — once deployed on Netlify, submissions go straight to Netlify Forms.`
        );
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setFeedback(err.message || "Unable to send message right now.");
      }
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div
          ref={reveal.ref}
          className={`card-surface contact-shell reveal ${
            reveal.revealed ? "revealed" : ""
          }`}
        >
          <div className="contact-shell__info">
            <span className="section-tag">04 // CONNECT</span>
            <h2 className="section-title">Let&apos;s Build Something Great</h2>
            <p>
              I&apos;m {profile.name}, a {profile.education} actively building full-stack
              MERN projects and open to internships, web development projects, and
              collaborative opportunities.
            </p>

            <div className="contact-cards">
              <div className="contact-mini">
                <span className="contact-mini__label">Role</span>
                <strong>{profile.title}</strong>
              </div>
              <div className="contact-mini">
                <span className="contact-mini__label">Education</span>
                <strong>{profile.education}</strong>
              </div>
              <a
                href="https://wanderlust-project-bxy2.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-mini contact-mini--link"
              >
                <span className="contact-mini__label">Featured Live App</span>
                <strong>Wanderlust (Render) &#8599;</strong>
              </a>
            </div>
          </div>

          <form
            className="contact-form"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />

            <div className="form-group">
              <label htmlFor="sender-name">Your Name</label>
              <input
                type="text"
                id="sender-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Recruiter / Teammate"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="sender-email">Email Address</label>
              <input
                type="email"
                id="sender-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="sender-message">Message</label>
              <textarea
                id="sender-message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project, internship, or collaboration..."
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn--primary btn--full"
              disabled={status === "submitting"}
            >
              <span>
                {status === "submitting" ? "Sending..." : "Send Message"}
              </span>
            </button>

            {feedback && (
              <p
                className={`form-feedback ${
                  status === "error" ? "form-feedback--error" : "form-feedback--success"
                }`}
                role="status"
                aria-live="polite"
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
