// Wraps a page section. tone="navy" (default) or "beige" for the soft light sections.
export default function Section({ id, tone = "navy", padding = "py-20", children }) {
  const light = tone === "beige";
  return (
    <section id={id} className={light ? "bg-beige text-navy" : "text-white"}>
      <div className={`mx-auto max-w-6xl px-6 ${padding}`}>{children}</div>
    </section>
  );
}
