import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub, FaCode } from "react-icons/fa";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import { container, item, viewport } from "../motionVariants";
import { GITHUB } from "../data";

// Screenshots live in  src/assets/projects/
// Each project's `shot` is the file name WITHOUT the extension.
// Projects with no matching file keep the gradient placeholder.
const shots = import.meta.glob("../assets/projects/*.{png,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
const shotFor = (name) => {
  const key = Object.keys(shots).find(
    (k) => k.split("/").pop().replace(/\.[^.]+$/, "") === name
  );
  return key ? shots[key] : undefined;
};

// NOTE: descriptions/tags for projects other than the first two are short
// placeholders based on the repo names. Edit them to match your real projects.
const PROJECTS = [
  {
    title: "Student Fees Management System",
    desc: "Full-stack fee management with REST APIs, role-based access and Docker deployment.",
    tags: ["Java", "Spring Boot", "Angular", "MySQL", "Docker"],
    repo: "fees-management-springboot-angular",
    demo: "https://fees-frontend.onrender.com",
    shot: "01-student-fees-management",
  },
  {
    title: "Store Rating System",
    desc: "Browse stores and submit ratings, with JWT auth and Admin/User roles.",
    tags: ["React", "NestJS", "MySQL", "TypeORM", "JWT"],
    repo: "store-rate",
    shot: "02-store-rating-system",
  },
  {
    title: "Resume Matcher",
    desc: "Matches resumes against job requirements.",
    tags: [],
    repo: "resume-matcher",
    shot: "03-resume-matcher",
  },
  {
    title: "BookShare Platform",
    desc: "A platform for sharing books between users.",
    tags: [],
    repo: "bookshare-platform",
    shot: "04-bookshare-platform",
  },
  {
    title: "Blog App",
    desc: "A blogging application with posts and users.",
    tags: [],
    repo: "blog-app",
    shot: "05-blog-app",
  },
  {
    title: "VeggieBox Backend",
    desc: "Backend services for a vegetable delivery app.",
    tags: [],
    repo: "veggiebox-backend",
    shot: "06-veggiebox-backend",
  },
  {
    title: "3D Models",
    desc: "Experiments with 3D models on the web.",
    tags: [],
    repo: "3d-models",
    shot: "07-3d-models",
  },
  {
    title: "Art Studio",
    desc: "An art studio website.",
    tags: [],
    repo: "Artstudio",
    shot: "08-art-studio",
  },
  {
    title: "Portfolio",
    desc: "This portfolio, built with React, Tailwind and Framer Motion.",
    tags: ["React", "Tailwind", "Framer Motion"],
    repo: "ankita-portfolio",
    shot: "09-portfolio",
  },
];

function Thumb({ image, title }) {
  const [ok, setOk] = useState(Boolean(image));
  return (
    <div className="relative h-40 overflow-hidden bg-sky">
      {ok ? (
        <img
          src={image}
          alt={`${title} preview`}
          onError={() => setOk(false)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
        />
      ) : (
        <div className="grid h-full w-full place-items-center bg-linear-to-br from-navy via-teal to-sky transition-transform duration-500 group-hover:scale-110">
          <FaCode size={40} className="text-white/70" />
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? PROJECTS : PROJECTS.slice(0, 6);

  return (
    <Section id="projects" tone="beige">
      <SectionHeading tone="beige" title="Projects" subtitle="Selected work from my GitHub." />

      <motion.div
        layout
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence initial={false}>
          {visible.map((p) => (
            <motion.article
              key={p.repo}
              layout
              variants={item}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ y: -6 }}
              className="card-light card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              <Thumb image={shotFor(p.shot || p.repo)} title={p.title} />

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-navy">{p.title}</h3>
                <p className="mt-2 flex-1 text-[15px] text-navy/70">{p.desc}</p>

                {p.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-md bg-sky px-2 py-1 font-mono text-xs text-navy">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-semibold">
                  <a
                    href={`${GITHUB}/${p.repo}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-teal px-4 py-2 text-white transition hover:scale-105 hover:bg-navy"
                  >
                    <FaGithub size={15} /> GitHub
                  </a>
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-teal px-4 py-2 text-navy transition hover:scale-105 hover:bg-sky"
                    >
                      Live Demo <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <button
          onClick={() => setShowAll((s) => !s)}
          className="rounded-lg border border-teal px-5 py-2.5 font-medium text-navy transition hover:scale-105 hover:bg-sky"
        >
          {showAll ? "Show less" : `Show all ${PROJECTS.length}`}
        </button>
        <a
          href={GITHUB}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-teal hover:underline"
        >
          More on GitHub
        </a>
      </div>
    </Section>
  );
}