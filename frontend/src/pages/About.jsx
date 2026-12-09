import { motion } from "framer-motion";
import {
  GraduationCap,
  Wrench,
  Briefcase,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import { container, item, viewport } from "../motionVariants";
import { EXPERIENCE } from "../experienceData";
import avatarImg from "../assets/projects/avatar1.png";

const NAME = "Ankita Gaikwad";
const RESUME = "/Ankita-Gaikwad-Resume.pdf"; // place the PDF in /public

const go = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const HIGHLIGHTS = [
  "MCA · JSPM University",
  "Java · Spring Boot · React",
  "Pune, India",
  "Open to software roles",
];

const CARDS = [
  {
    Icon: GraduationCap,
    title: "Education",
    lines: [
      "MCA, JSPM University, Pune (2024 – 2026)",
      "BCA, Shivaji University (2021 – 2024), 75%",
    ],
  },
  {
    Icon: Wrench,
    title: "Technical background",
    lines: [
      "Full-stack development with Java, Spring Boot and React",
      "REST APIs, authentication and relational databases (MySQL)",
    ],
  },
  {
    Icon: Briefcase,
    title: "Internships",
    lines: EXPERIENCE.map((e) => `${e.role}, ${e.company}`),
  },
];

export default function About({ avatar = avatarImg }) {
  return (
    <Section id="about" tone="beige" padding="py-16">
      <SectionHeading tone="beige" title="About me" />

      {/* Subtitle with stronger contrast than the default */}
      <motion.p
        variants={item}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-3 text-navy/75"
      >
        Background, experience and learning.
      </motion.p>

      {/* Photo + intro */}
      <div className="mt-8 grid items-center gap-8 md:grid-cols-[340px_1fr] md:gap-12">
        <motion.div
          variants={item}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mx-auto md:mx-0"
        >
          {/* gentle floating loop; MotionConfig reducedMotion="user" in App
              turns this off for visitors who prefer reduced motion */}
          <motion.img
            src={avatar}
            alt={`${NAME} illustration`}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-sm object-contain md:-ml-4"
          />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p
            variants={item}
            className="max-w-3xl text-[17px] leading-relaxed text-navy/80"
          >
            I'm an MCA graduate from JSPM University, Pune, who enjoys building
            full-stack applications: REST APIs, authentication, relational
            databases and clean interfaces. I like solving problems step by
            step, writing readable code and learning something new from every
            project.
          </motion.p>

          {/* Highlight chips */}
          <motion.ul variants={container} className="mt-5 flex flex-wrap gap-2">
            {HIGHLIGHTS.map((h) => (
              <motion.li
                key={h}
                variants={item}
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-3 py-1.5 text-sm text-navy"
              >
                {h === "Pune, India" && <MapPin size={14} />}
                {h}
              </motion.li>
            ))}
          </motion.ul>

          {/* Actions */}
          <motion.div variants={item} className="mt-6 flex flex-wrap gap-3">
            <motion.a
              href={RESUME}
              download
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 font-semibold text-white"
            >
              <Download size={16} />
              Download resume
            </motion.a>
            <motion.button
              onClick={() => go("contact")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-white px-5 py-2.5 font-semibold text-navy"
            >
              <Mail size={16} />
              Get in touch
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Info cards */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-10 grid gap-6 md:grid-cols-3"
      >
        {CARDS.map(({ Icon, title, lines }) => (
          <motion.div
            key={title}
            variants={item}
            whileHover={{ y: -5 }}
            className="card-light card-hover rounded-2xl p-6"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-sky text-navy">
              <Icon size={22} />
            </span>
            <h3 className="mt-4 font-semibold text-navy">{title}</h3>
            <ul className="mt-3 space-y-2 text-[15px] text-navy/70">
              {lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}