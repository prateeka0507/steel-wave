import { motion, useReducedMotion } from "framer-motion";

import { useMotionProfile } from "@/hooks/use-motion-profile";

const items = [
  {
    t: "High-Rise Frames",
    d: "Multi-storey moment frames detailed to AISC.",
    c: "from-primary/30 to-accent/10",
    image: "/showcase/high-rise-frames.png",
    imageAlt: "Steel high-rise structural frame under construction",
  },
  {
    t: "Steel Bridges",
    d: "Plate girders and trusses, weld-mapped.",
    c: "from-accent/30 to-primary/10",
    image: "/showcase/steel-bridges.png",
    imageAlt: "Steel truss railway bridge spanning a highway",
  },
  {
    t: "BIM Coordination",
    d: "Federated MEP-structure clash workflows.",
    c: "from-primary/20 to-glow/20",
    image: "/showcase/bim-coordination.png",
    imageAlt: "Isometric building models showing architecture, structure, and MEP coordination",
  },
  {
    t: "Industrial Plants",
    d: "Pipe-racks, platforms, equipment supports.",
    c: "from-glow/20 to-primary/20",
    image: "/showcase/industrial-plants.png",
    imageAlt: "Large industrial plant with piping and structures at twilight",
  },
] as const;

function ShowcaseCard({
  it,
  i,
}: {
  it: (typeof items)[number];
  i: number;
}) {
  const mp = useMotionProfile();
  const reduced = !!useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={mp.viewport}
      transition={
        reduced ? { duration: 0 } : { delay: i * (mp.isMobile ? 0.06 : 0.1), duration: 0.5 }
      }
      whileHover={mp.reduceMotion || mp.isMobile ? undefined : { y: -4, transition: { duration: 0.25 } }}
      whileTap={mp.tap}
      className="group neon-border relative flex h-64 flex-col justify-end overflow-hidden rounded-xl bg-card shadow-sm md:h-72 touch-manipulation"
    >
      <img
        src={it.image}
        alt={it.imageAlt}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover ${reduced ? "" : "transition-transform duration-700 ease-out group-hover:scale-[1.04]"}`}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy/92 via-navy/45 to-navy/15"
        aria-hidden
      />
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${it.c} opacity-[0.28] mix-blend-soft-light`}
        aria-hidden
      />
      <motion.div className="relative border-t border-white/20 bg-white/90 p-6 backdrop-blur-md">
        <h3 className="font-display text-lg font-semibold text-navy">{it.t}</h3>
        <p className="mt-1 text-sm text-navy/65">{it.d}</p>
      </motion.div>
    </motion.div>
  );
}

export function Showcase() {
  return (
    <section id="showcase" className="relative overflow-hidden py-24 md:py-28">
      <div className="absolute inset-0 grid-bg opacity-45" />
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          className="mb-12 text-center md:mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-eyebrow mb-3">3D showcase</div>
          <h2 className="text-3xl font-bold tracking-tight text-navy md:text-5xl">
            Modeling that <span className="text-gradient">performs</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-navy/65">
            Representative project types we detail—from high-rise moment frames to industrial facilities.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {items.map((it, i) => (
            <ShowcaseCard key={it.t} it={it} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
