import { motion } from "framer-motion";

const t = [
  { q: "Steel Wave's Tekla models are the cleanest we've handed to fabrication in a decade.", n: "M. Halverson", r: "VP Engineering, Northbridge Steel" },
  { q: "Clash detection caught issues other firms missed — saved weeks on the high-rise.", n: "S. Patel", r: "Project Director, Vertex EPC" },
  { q: "Fabrication release is genuinely turnkey. Drawings land, the shop runs.", n: "R. Okafor", r: "Operations Lead, Ironcast Fab" },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden py-24 md:py-28">
      <motion.div
        className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 grid-bg opacity-28" />
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          className="mb-12 text-center md:mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-eyebrow mb-3">Testimonials</div>
          <h2 className="text-3xl font-bold tracking-tight text-navy md:text-5xl">
            Trusted by <span className="text-gradient">engineering leaders</span>
          </h2>
        </motion.div>
        <div className="grid gap-5 md:grid-cols-3">
          {t.map((x, i) => (
            <motion.div
              key={x.n}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, boxShadow: "0 20px 50px -20px oklch(0.55 0.24 264 / 0.2)" }}
              className="neon-border flex flex-col rounded-xl bg-card p-6 md:p-7"
            >
              <motion.svg
                className="h-6 w-6 text-primary/30"
                fill="currentColor"
                viewBox="0 0 32 32"
                aria-hidden
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.05 }}
              >
                <path d="M10 8c-3 0-6 3-6 7v9h9V15h-5c0-2 1-4 3-5l-1-2zm14 0c-3 0-6 3-6 7v9h9V15h-5c0-2 1-4 3-5l-1-2z" />
              </motion.svg>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-navy/75">{x.q}</p>
              <div className="mt-6 border-t border-border pt-5">
                <div className="font-display text-sm font-semibold text-navy">{x.n}</div>
                <div className="mt-0.5 text-xs text-navy/50">{x.r}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
