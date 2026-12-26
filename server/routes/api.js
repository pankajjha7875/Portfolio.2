import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { portfolioData } from "../data/portfolioData.js";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const messagesFile = path.join(__dirname, "..", "data", "messages.json");

router.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "pankaj-3d-portfolio-api",
    timestamp: new Date().toISOString()
  });
});

router.get("/portfolio", (_req, res) => {
  res.json(portfolioData);
});

router.get("/skills", (req, res) => {
  const { category } = req.query;
  if (!category || category === "all") {
    return res.json(portfolioData.skills);
  }
  const filtered = portfolioData.skills.filter(
    (skill) => skill.category.toLowerCase() === String(category).toLowerCase()
  );
  return res.json(filtered);
});

router.get("/projects", (_req, res) => {
  res.json(portfolioData.projects);
});

router.get("/projects/:id", (req, res) => {
  const project = portfolioData.projects.find((item) => item.id === req.params.id);
  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }
  return res.json(project);
});

router.post("/contact", async (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  const email = String(req.body?.email ?? "").trim();
  const message = String(req.body?.message ?? "").trim();

  if (name.length < 2) {
    return res.status(400).json({ error: "Please enter your name (at least 2 characters)." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  if (message.length < 5) {
    return res.status(400).json({ error: "Please write a message of at least 5 characters." });
  }

  const entry = {
    id: `msg_${Date.now()}`,
    name,
    email,
    message,
    createdAt: new Date().toISOString()
  };

  try {
    let existing = [];
    try {
      const raw = await fs.readFile(messagesFile, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.push(entry);
    await fs.writeFile(messagesFile, JSON.stringify(existing, null, 2), "utf8");

    return res.status(201).json({
      ok: true,
      id: entry.id,
      message: `Thank you, ${name}! Your message has been saved by the Node.js backend.`
    });
  } catch (err) {
    return res.status(500).json({ error: "Failed to store message on server." });
  }
});

export default router;
