import { motion } from "framer-motion";
import { item, viewport } from "../motionVariants";

export default function SectionHeading({ title, subtitle, tone = "navy" }) {
  const light = tone === "beige";
  return (
    <motion.div variants={item} initial="hidden" whileInView="show" viewport={viewport}>
      <h2
        className={`text-3xl font-bold tracking-tight md:text-4xl ${
          light ? "text-navy" : "text-white"
        }`}
      >
        {title}
      </h2>
      <div className="mt-3 h-1 w-14 rounded-full bg-teal" />
      {subtitle && (
        <p className={`mt-4 max-w-2xl ${light ? "text-navy/70" : "text-sky/80"}`}>{subtitle}</p>
      )}
    </motion.div>
  );
}
