// Shared framer-motion variants

// Animate once, when ~20% of the element is visible
export const viewport = { once: true, amount: 0.2 };

export const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};