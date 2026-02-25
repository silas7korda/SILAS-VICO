import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("vjx_applications.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY,
    full_name TEXT,
    dob TEXT,
    phone TEXT,
    email TEXT,
    region_city TEXT,
    address TEXT,
    status TEXT,
    details TEXT, -- JSON string for dynamic fields
    skills TEXT, -- JSON string
    motivation TEXT, -- JSON string
    application_status TEXT DEFAULT 'Under Review',
    payment_status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // API Routes
  app.post("/api/applications/submit", (req, res) => {
    const { id, personal, details, skills, motivation } = req.body;
    
    try {
      db.prepare(`
        INSERT INTO applications (id, full_name, dob, phone, email, region_city, address, status, details, skills, motivation, payment_status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        personal.fullName,
        personal.dob,
        personal.phone,
        personal.email,
        personal.regionCity,
        personal.address,
        personal.status,
        JSON.stringify(details),
        JSON.stringify(skills),
        JSON.stringify(motivation),
        'Paid'
      );
      res.json({ success: true, applicationId: id });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to save application" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
