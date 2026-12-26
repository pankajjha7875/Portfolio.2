import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import apiRouter from "./routes/api.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

// Load .env from server/.env or root .env (Node.js native loader)
for (const envPath of [path.join(__dirname, ".env"), path.join(rootDir, ".env")]) {
  if (fs.existsSync(envPath) && typeof process.loadEnvFile === "function") {
    process.loadEnvFile(envPath);
  }
}

const assetsDir = path.join(rootDir, "Assets");
const clientDistDir = path.join(rootDir, "client", "dist");

const app = express();
const PORT = Number(process.env.PORT || 5000);
const CORS_ORIGIN = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
  : "*";

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json({ limit: "1mb" }));

// Serve user's Assets folder (profile image, etc.)
app.use("/assets", express.static(assetsDir));

// REST API routes
app.use("/api", apiRouter);

// Serve production React build if available
if (fs.existsSync(clientDistDir)) {
  app.use(express.static(clientDistDir));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api") || req.path.startsWith("/assets")) {
      return next();
    }
    return res.sendFile(path.join(clientDistDir, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(
    `Portfolio Node.js server listening on http://localhost:${PORT} (${
      process.env.NODE_ENV || "development"
    })`
  );
});
