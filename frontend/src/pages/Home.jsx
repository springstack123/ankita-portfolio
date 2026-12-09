import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import Section from "../components/Section";
import CodeCard from "../components/CodeCard";
import { EMAIL, LINKEDIN, GITHUB } from "../data";

const ROLES = ["Java Developer", "Spring Boot Developer", "React Developer"];

const SOCIALS = [
  { label: "GitHub", href: GITHUB, Icon: FaGithub },
  { label: "LinkedIn", href: LINKEDIN, Icon: FaLinkedin },
  { label: "Email", href: `mailto:${EMAIL}`, Icon: Mail },
];

// Letter-by-letter reveal for the name
const nameWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.3 } },
};
const letter = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: "spring", damping: 14, stiffness: 140 } },
};

function AnimatedName({ text }) {
  return (
    <motion.h1
      variants={nameWrap}
      initial="hidden"
      animate="show"
      aria-label={text}
      className="text-5xl font-bold tracking-tight text-white md:text-6xl"
    >
      {text.split(" ").map((word, wi) => (
        <span key={wi} aria-hidden="true" className="mr-3 inline-block whitespace-nowrap">
          {word.split("").map((ch, ci) => (
            <motion.span key={`${wi}-${ci}`} variants={letter} className="inline-block">
              {ch}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h1>
  );
}

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function Home({
  name = "Ankita Gaikwad",
  resumeHref = "/Ankita-Gaikwad-Resume.pdf", // put the PDF in /public
}) {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <Section id="home" padding="py-24">
      <div className="grid items-center gap-14 md:grid-cols-2">
        {/* LEFT */}
        <div>
          <motion.p {...fadeUp(0.1)} className="mb-3 font-mono text-base text-teal-light">
            Hello, I'm
          </motion.p>

          <AnimatedName text={name} />

          <motion.p
            {...fadeUp(1)}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-medium text-sky"
          >
            {ROLES.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {r}
                {i < ROLES.length - 1 && <span className="text-teal" aria-hidden="true">|</span>}
              </span>
            ))}
          </motion.p>

          <motion.div
            {...fadeUp(1.15)}
            className="mt-6 max-w-xl space-y-3 text-[17px] leading-relaxed text-white/75"
          >
            <p>
              I build modern, scalable and user-friendly web applications using
              Java, Spring Boot, React and MySQL.
            </p>
            <p className="font-medium text-sky">MCA Graduate – JSPM University, Pune.</p>
          </motion.div>

          <motion.div {...fadeUp(1.3)} className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => go("projects")}
              className="rounded-lg bg-teal px-6 py-3 font-semibold text-white shadow-lg shadow-black/20 transition hover:scale-105 hover:bg-teal-light hover:text-navy"
            >
              Explore Projects
            </button>
            <a
              href={resumeHref}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-teal px-6 py-3 font-semibold text-sky transition hover:scale-105 hover:bg-white/5"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>

          <motion.div {...fadeUp(1.45)} className="mt-7 flex items-center gap-3">
            {SOCIALS.map(({ label, href, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                whileHover={{ y: -3, scale: 1.08 }}
                className="grid h-11 w-11 place-items-center rounded-full border border-teal/50 text-sky transition-colors hover:border-teal-light hover:text-white"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT: code preview card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          <CodeCard />
        </motion.div>
      </div>
    </Section>
  );
}
