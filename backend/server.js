import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import nodemailer from "nodemailer";
import mysql from "mysql2/promise";

// Load backend/.env locally (on Render the variables come from the dashboard)
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env") });

const env = (k) => (process.env[k] ?? "").trim();

const PORT = env("PORT") || 5000;
const IS_PROD = env("NODE_ENV") === "production";
const CLIENT_ORIGIN = env("CLIENT_ORIGIN") || "http://localhost:5173";

// --- Email: Resend (HTTPS API, works on Render free) OR Gmail SMTP (local dev) ---
const RESEND_API_KEY = env("RESEND_API_KEY");
const MAIL_FROM = env("MAIL_FROM") || "Portfolio <onboarding@resend.dev>";
const MAIL_USER = env("MAIL_USER");
// Gmail shows App Passwords with spaces ("abcd efgh ijkl mnop"); remove them
const MAIL_PASS = env("MAIL_PASS").replace(/\s+/g, "");
const MAIL_TO = env("MAIL_TO") || MAIL_USER;

// --- Optional MySQL ---
const DB_HOST = env("DB_HOST");
const DB_USER = env("DB_USER");
const DB_PASSWORD = env("DB_PASSWORD");
const DB_NAME = env("DB_NAME");

const app = express();

// Render sits behind a proxy; needed so the rate limiter sees real visitor IPs
app.set("trust proxy", 1);

app.use(helmet());
app.use(cors({ origin: CLIENT_ORIGIN.split(",").map((s) => s.trim()) }));
app.use(express.json({ limit: "10kb" }));

// Max 5 messages per IP per 15 minutes (spam protection)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: "Too many messages. Please try again later." },
});

const pool = DB_HOST
  ? mysql.createPool({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      connectionLimit: 5,
    })
  : null;

const placeholder = MAIL_PASS.startsWith("paste-your");
const smtp =
  MAIL_USER && MAIL_PASS && !placeholder
    ? nodemailer.createTransport({
        service: "gmail",
        auth: { user: MAIL_USER, pass: MAIL_PASS },
      })
    : null;

const emailEnabled = Boolean(RESEND_API_KEY || smtp);

// ---- Startup checks ----
console.log(
  `Email: ${RESEND_API_KEY ? "Resend API" : smtp ? "Gmail SMTP" : "not configured"} | DB configured: ${Boolean(pool)}`
);
if (!RESEND_API_KEY) {
  smtp?.verify().then(
    () => console.log("Mail login OK"),
    (err) => console.error("Mail login FAILED:", err.message)
  );
}

const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function sendEmail({ name, email, message }) {
  const subject = `Portfolio message from ${name}`;
  const text = `From: ${name} <${email}>\n\n${message}`;
  const html = `<p><b>From:</b> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`;

  if (RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from: MAIL_FROM, to: [MAIL_TO], reply_to: email, subject, text, html }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return;
  }

  await smtp.sendMail({
    from: `"Portfolio" <${MAIL_USER}>`,
    to: MAIL_TO,
    replyTo: email,
    subject,
    text,
    html,
  });
}

app.get("/", (_req, res) => res.send("Portfolio API is running."));
app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.post("/api/contact", contactLimiter, async (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  const email = String(req.body?.email ?? "").trim();
  const message = String(req.body?.message ?? "").trim();
  const honeypot = String(req.body?.website ?? "");

  if (honeypot) return res.json({ ok: true }); // silently drop bots

  if (!name || name.length > 100)
    return res.status(400).json({ ok: false, error: "Please enter your name." });
  if (!emailOk(email) || email.length > 150)
    return res.status(400).json({ ok: false, error: "Please enter a valid email." });
  if (message.length < 5 || message.length > 3000)
    return res.status(400).json({ ok: false, error: "Message must be 5–3000 characters." });

  let saved = false;
  let mailed = false;
  let lastError = "";

  try {
    if (pool) {
      await pool.execute(
        "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
        [name, email, message]
      );
      saved = true;
    }
  } catch (err) {
    console.error("DB error:", err.message);
    lastError = `DB: ${err.message}`;
  }

  try {
    if (emailEnabled) {
      await sendEmail({ name, email, message });
      mailed = true;
    }
  } catch (err) {
    console.error("Mail error:", err.message);
    lastError = `Mail: ${err.message}`;
  }

  if (!saved && !mailed) {
    const body = {
      ok: false,
      error: "Could not send your message. Please email me directly.",
    };
    // Technical detail is shown only outside production (set NODE_ENV=production on Render)
    if (!IS_PROD) {
      body.detail = lastError || "Email and DB are both not configured (check backend/.env).";
    }
    return res.status(500).json(body);
  }

  res.json({ ok: true });
});

app.use((_req, res) => res.status(404).json({ ok: false, error: "Not found" }));

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));