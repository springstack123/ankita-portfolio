import { motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { EMAIL, LINKEDIN, GITHUB } from "../data";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = [
  { label: "GitHub", href: GITHUB, Icon: FaGithub },
  { label: "LinkedIn", href: LINKEDIN, Icon: FaLinkedin },
  { label: "Email", href: `mailto:${EMAIL}`, Icon: Mail },
];

export default function Footer() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="border-t border-teal/30 bg-navy">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold text-white">Ankita Gaikwad</p>
          <p className="mt-2 max-w-xs text-sm text-sky/70">
            MCA graduate building full-stack apps with Java, Spring Boot and React.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-semibold text-white">Quick links</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <button onClick={() => go(id)} className="text-sky/70 transition hover:text-white">
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-semibold text-white">Find me on</p>
          <div className="mt-3 flex gap-3">
            {SOCIALS.map(({ label, href, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                whileHover={{ y: -4, scale: 1.08 }}
                className="grid h-10 w-10 place-items-center rounded-full border border-teal/50 text-sky transition-colors hover:border-teal-light hover:text-white"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-teal/30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 text-sm text-sky/70">
          <p>© {new Date().getFullYear()} Ankita Gaikwad. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 transition hover:text-white"
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
