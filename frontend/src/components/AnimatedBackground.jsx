// Soft teal gradient orbs + faint floating particles. Pure CSS, very low opacity.
const rand = (seed) => {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
};

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  left: rand(i + 1) * 100,
  top: rand(i + 50) * 100,
  size: 2 + rand(i + 99) * 2.5,
  dur: 9 + rand(i + 7) * 9,
  delay: -rand(i + 3) * 12,
}));

const ORBS = [
  { pos: "-left-40 -top-32 h-[32rem] w-[32rem] bg-teal opacity-25", delay: 0 },
  { pos: "-right-40 top-1/3 h-[28rem] w-[28rem] bg-sky opacity-10", delay: -9 },
  { pos: "-bottom-40 left-1/4 h-[30rem] w-[30rem] bg-teal opacity-20", delay: -16 },
];

export default function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {ORBS.map((o, i) => (
        <div
          key={i}
          className={`orb absolute rounded-full blur-3xl ${o.pos}`}
          style={{ animationDelay: `${o.delay}s` }}
        />
      ))}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="particle absolute rounded-full bg-sky"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
