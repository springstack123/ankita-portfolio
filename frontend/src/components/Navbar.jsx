import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Avatar from "./Avatar";
import avatarImg from "../assets/projects/avatar.jpg";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({
  name = "Ankita Gaikwad",
  title = "Java · Spring Boot · React",
  avatar = avatarImg,
}) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-teal/30 bg-navy/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
        <button
          onClick={() => go("home")}
          className="flex items-center gap-3 text-left"
          aria-label="Go to top"
        >
          <Avatar
            src={avatar}
            name={name}
            className="h-11 w-11 rounded-full text-sm ring-2 ring-teal"
          />
          <span>
            <span className="block font-semibold leading-tight text-white">{name}</span>
            <span className="hidden font-mono text-xs text-sky/80 sm:block">{title}</span>
          </span>
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => go(id)}
              className={`relative py-1 text-[15px] transition-colors duration-200 ${
                active === id ? "font-semibold text-white" : "text-sky/80 hover:text-white"
              }`}
            >
              {label}
              {active === id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-[3px] left-0 right-0 h-[3px] rounded bg-teal"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
            </button>
          ))}
        </nav>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-teal/40 text-white transition hover:bg-white/10 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-teal/30 md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-3">
              {LINKS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => go(id)}
                  className={`rounded-md px-3 py-2 text-left ${
                    active === id ? "bg-teal/30 font-semibold text-white" : "text-sky/80"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}