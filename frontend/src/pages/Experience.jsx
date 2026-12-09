import { motion } from "framer-motion";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import { container, item, viewport } from "../motionVariants";
import { EXPERIENCE } from "../experienceData";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading title="Experience" subtitle="Internships and hands-on industry work." />

      <motion.ol
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="relative mt-10 space-y-6 border-l border-teal/40 pl-8"
      >
        {EXPERIENCE.map((e) => (
          <motion.li key={`${e.company}-${e.role}`} variants={item} className="relative">
            <span className="absolute -left-[43px] top-7 h-5 w-5 rounded-full bg-teal ring-4 ring-navy" />
            <div className="glass card-hover rounded-2xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">{e.role}</h3>
                {e.period && <span className="font-mono text-xs text-teal-light">{e.period}</span>}
              </div>
              <p className="mt-1 text-sky">{e.company}</p>
              {e.points?.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] text-white/75">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  );
}
