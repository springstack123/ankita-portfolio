import { useState } from "react";
import { motion } from "framer-motion";
import { FaJava, FaReact, FaPython, FaDocker } from "react-icons/fa";
import { SiSpringboot, SiMysql } from "react-icons/si";

const SNIPPETS = {
  "ProjectController.java": `@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectService service;

    public ProjectController(ProjectService service) {
        this.service = service;
    }

    @GetMapping
    public List<Project> getAll() {
        return service.findAll();
    }
}`,
  "Developer.jsx": `export default function Developer() {
  const skills = ["Java", "Spring Boot", "React"];

  return (
    <Portfolio
      name="Ankita Gaikwad"
      skills={skills}
      openToWork
    />
  );
}`,
};

// --- tiny syntax highlighter (Java + JSX), colours from the Navy & Teal palette ---
const KEYWORDS = new Set([
  "public", "private", "class", "return", "new", "this", "final",
  "export", "default", "function", "const", "import", "from", "static", "void",
]);
const TOKEN_RE = /(\/\/.*)|("[^"]*")|(@\w+)|(\b[A-Z][A-Za-z0-9]*\b)|(\b[a-z]\w*\b)|(\s+)|(.)/g;

function highlight(line) {
  const out = [];
  for (const m of line.matchAll(TOKEN_RE)) {
    const [text, comment, str, ann, type, word] = m;
    let cls = "text-white/85";
    if (comment) cls = "italic text-white/40";
    else if (str) cls = "text-beige";
    else if (ann || type) cls = "text-teal-light";
    else if (word && KEYWORDS.has(word)) cls = "font-semibold text-sky";
    out.push({ text, cls });
  }
  return out;
}

const ICONS = [
  { Icon: FaJava, label: "Java", pos: "left-0 top-0" },
  { Icon: FaReact, label: "React", pos: "right-6 top-0" },
  { Icon: SiSpringboot, label: "Spring Boot", pos: "left-0 top-1/2 -translate-y-1/2" },
  { Icon: SiMysql, label: "MySQL", pos: "right-0 top-1/2 -translate-y-1/2" },
  { Icon: FaPython, label: "Python", pos: "bottom-0 left-8" },
  { Icon: FaDocker, label: "Docker", pos: "bottom-0 right-0" },
];

export default function CodeCard() {
  const files = Object.keys(SNIPPETS);
  const [file, setFile] = useState(files[0]);
  const lines = SNIPPETS[file].split("\n");

  return (
    <div className="relative mx-auto w-full max-w-xl px-5 py-9 sm:px-8">
      {/* floating technology cards */}
      {ICONS.map(({ Icon, label, pos }, i) => (
        <div key={label} className={`absolute z-10 ${pos}`}>
          <motion.div
            title={label}
            aria-label={label}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
            whileHover={{ scale: 1.1 }}
            className="grid h-11 w-11 place-items-center rounded-xl border border-teal/50 bg-navy/80 text-sky shadow-lg backdrop-blur-md transition-colors hover:border-teal-light sm:h-12 sm:w-12"
          >
            <Icon size={22} />
          </motion.div>
        </div>
      ))}

      {/* code window */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="glass overflow-hidden rounded-2xl"
      >
        <div className="flex items-center gap-4 border-b border-teal/30 bg-white/5 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-teal-light/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-teal/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-sky/50" />
          </div>
          <div role="tablist" className="flex gap-1 overflow-x-auto">
            {files.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={file === f}
                onClick={() => setFile(f)}
                className={`whitespace-nowrap rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                  file === f ? "bg-white/10 text-white" : "text-sky/60 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6 sm:text-[13px]">
          <code>
            {lines.map((line, i) => (
              <div key={`${file}-${i}`} className="flex">
                <span className="mr-4 w-5 shrink-0 select-none text-right text-white/25">{i + 1}</span>
                <span className="whitespace-pre">
                  {highlight(line).map((t, j) => (
                    <span key={j} className={t.cls}>{t.text}</span>
                  ))}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </motion.div>
    </div>
  );
}
