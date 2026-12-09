import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import { container, viewport } from "../motionVariants";
import { EMAIL, PHONE, LINKEDIN, GITHUB } from "../data";
import { sendContact } from "../sendContact";

const CONTACTS = [
  { label: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail },
  { label: PHONE, href: `tel:+91${PHONE}`, Icon: Phone },
  { label: "LinkedIn", href: LINKEDIN, Icon: FaLinkedin },
  { label: "GitHub", href: GITHUB, Icon: FaGithub },
];

const slideUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const field =
  "w-full rounded-lg border border-teal/30 bg-white px-4 py-3 text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/30";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  // Sends the message to the Express backend (POST /api/contact)
  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);

    setStatus("sending");
    setError("");

    try {
      await sendContact({
        name: f.get("name"),
        email: f.get("email"),
        message: f.get("message"),
        website: f.get("website"), // honeypot: real visitors leave it empty
      });
      setStatus("sent");
      form.reset();
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Can't reach the server. Please email me directly."
          : err.message
      );
      setStatus("error");
    }
  };

  return (
    <Section id="contact" tone="beige">
      <SectionHeading
        tone="beige"
        title="Contact"
        subtitle="Open to software development roles. Email is the fastest way to reach me."
      />

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid content-start gap-4"
        >
          {CONTACTS.map(({ label, href, Icon }) => (
            <motion.li key={label} variants={slideUp} whileHover={{ x: 6 }}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="card-light card-hover flex items-center gap-3 rounded-xl px-5 py-4 text-navy"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-sky text-navy">
                  <Icon size={18} />
                </span>
                <span className="break-all">{label}</span>
              </a>
            </motion.li>
          ))}
        </motion.ul>

        <motion.form
          onSubmit={send}
          variants={slideUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="card-light space-y-4 rounded-2xl p-6"
        >
          <label className="block text-sm font-medium text-navy/80">
            Your name
            <input name="name" required maxLength={100} className={`${field} mt-1`} />
          </label>

          <label className="block text-sm font-medium text-navy/80">
            Your email
            <input
              name="email"
              type="email"
              required
              maxLength={150}
              className={`${field} mt-1`}
            />
          </label>

          <label className="block text-sm font-medium text-navy/80">
            Message
            <textarea
              name="message"
              required
              minLength={5}
              maxLength={3000}
              rows={5}
              className={`${field} mt-1`}
            />
          </label>

          {/* Honeypot: hidden from people, bots tend to fill it in */}
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <motion.button
            type="submit"
            disabled={status === "sending"}
            whileHover={status === "sending" ? undefined : { scale: 1.05 }}
            whileTap={status === "sending" ? undefined : { scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-lg bg-teal px-6 py-3 font-semibold text-white shadow-md transition hover:bg-navy disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={16} />
            {status === "sending" ? "Sending..." : "Send message"}
          </motion.button>

          {/* Result message */}
          <div aria-live="polite">
            <AnimatePresence mode="wait">
              {status === "sent" && (
                <motion.p
                  key="sent"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-sm font-medium text-green-700"
                >
                  <CheckCircle2 size={18} />
                  Thanks! Your message was sent. I'll reply soon.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  key="error"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-sm font-medium text-red-700"
                >
                  <AlertCircle size={18} />
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}