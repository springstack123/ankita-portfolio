import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env") });

const user = (process.env.MAIL_USER || "").trim();
const pass = (process.env.MAIL_PASS || "").replace(/\s+/g, "");

console.log("MAIL_USER:", user || "(empty)");
console.log("MAIL_PASS length:", pass.length, "(should be 16)");

const t = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });

t.verify().then(
  () => console.log("Mail login OK"),
  (e) => console.error("Mail login FAILED:", e.message)
);