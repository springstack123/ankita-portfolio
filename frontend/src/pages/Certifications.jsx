import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import { container, item, viewport } from "../motionVariants";
import { CERTIFICATIONS, LINKEDIN_CERTS_URL } from "../certificationsData";

export default function Certifications() {
  return (
    <Section id="certifications" tone="beige" padding="pt-20 pb-6">
      <SectionHeading
        tone="beige"
        title="Certifications"
        subtitle="Courses, job simulations and programs I have completed."
      />

      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {CERTIFICATIONS.map((c) => (
          <motion.li
            key={c.title}
            variants={item}
            whileHover={{ y: -5 }}
            className="card-light card-hover flex flex-col rounded-2xl p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky text-navy">
                <Award size={22} />
              </span>
              {c.date && (
                <span className="rounded-md bg-sky px-2 py-1 font-mono text-xs text-navy">
                  {c.date}
                </span>
              )}
            </div>

            <h3 className="mt-4 font-semibold text-navy">{c.title}</h3>
            {c.issuer && <p className="mt-1 text-[15px] text-navy/70">{c.issuer}</p>}

            {c.skills?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {c.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-teal/30 px-2 py-1 text-xs text-navy/80"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}

            {c.url && (
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-teal hover:underline"
              >
                View credential <ExternalLink size={14} />
              </a>
            )}
          </motion.li>
        ))}
      </motion.ul>

      <a
        href={LINKEDIN_CERTS_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex items-center gap-2 rounded-lg border border-teal px-5 py-2.5 font-medium text-navy transition hover:scale-105 hover:bg-sky"
      >
        <FaLinkedin size={18} /> See all on LinkedIn
      </a>
    </Section>
  );
}