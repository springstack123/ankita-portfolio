import { motion } from "framer-motion";
import {
  FaJava, FaReact, FaPython, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub,
  FaNodeJs, FaDocker, FaDatabase,
} from "react-icons/fa";
import {
  SiSpringboot, SiJavascript, SiMysql, SiBootstrap, SiExpress,
  SiMongodb, SiApachemaven, SiPostman, SiTensorflow,
} from "react-icons/si";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import { container, item, viewport } from "../motionVariants";

const MAIN = [
  { name: "Java", Icon: FaJava },
  { name: "Spring Boot", Icon: SiSpringboot },
  { name: "React", Icon: FaReact },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Python", Icon: FaPython },
  { name: "MySQL", Icon: SiMysql },
  { name: "HTML", Icon: FaHtml5 },
  { name: "CSS", Icon: FaCss3Alt },
  { name: "Bootstrap", Icon: SiBootstrap },
  { name: "Git", Icon: FaGitAlt },
  { name: "GitHub", Icon: FaGithub },
];

const MORE = [
  { name: "Node.js", Icon: FaNodeJs },
  { name: "Express.js", Icon: SiExpress },
  { name: "SQL", Icon: FaDatabase },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Docker", Icon: FaDocker },
  { name: "Maven", Icon: SiApachemaven },
  { name: "Postman", Icon: SiPostman },
  { name: "TensorFlow", Icon: SiTensorflow },
];

const CONCEPTS = ["RESTful APIs", "Authentication & authorization", "MVC architecture"];

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading title="Skills" subtitle="Technologies I work with." />

      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
      >
        {MAIN.map(({ name, Icon }) => (
          <motion.li
            key={name}
            variants={item}
            whileHover={{ y: -6 }}
            className="glass card-hover flex flex-col items-center gap-3 rounded-2xl px-4 py-6"
          >
            <Icon size={32} className="text-sky" />
            <span className="font-mono text-sm text-white">{name}</span>
          </motion.li>
        ))}
      </motion.ul>

      <h3 className="mt-12 font-semibold text-sky">Also working with</h3>
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-4 flex flex-wrap gap-3"
      >
        {MORE.map(({ name, Icon }) => (
          <motion.li
            key={name}
            variants={item}
            whileHover={{ scale: 1.05 }}
            className="glass card-hover flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-sm text-white"
          >
            <Icon size={16} className="text-sky" />
            {name}
          </motion.li>
        ))}
      </motion.ul>

      <h3 className="mt-10 font-semibold text-sky">Core concepts</h3>
      <ul className="mt-4 flex flex-wrap gap-3">
        {CONCEPTS.map((c) => (
          <li key={c} className="rounded-full border border-teal/50 px-4 py-1.5 text-sm text-white/85">
            {c}
          </li>
        ))}
      </ul>
    </Section>
  );
}
