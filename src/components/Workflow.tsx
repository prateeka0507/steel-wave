import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    t: "Structural input review",
    d: "Review structural sets, scope, and documents so the job starts with clarity — fewer gaps, less rework.",
  },
  {
    n: "02",
    t: "Job study & RFI",
    d: "Deep job study and timely RFIs so missing information is addressed before modeling and fabrication.",
  },
  {
    n: "03",
    t: "Tekla modeling",
    d: "Build an accurate 3D model as the single source of truth for detailing, coordination, and deliverables.",
  },
  {
    n: "04",
    t: "Detailing & drawings",
    d: "Develop shop and erection outputs — assemblies, parts, BOM, NC/DXF — aligned with fabrication and field needs.",
  },
  {
    n: "05",
    t: "Checking (QA)",
    d: "Model, connection, clash, and BOM checks so packages are complete and compliant before submission.",
  },
  {
    n: "06",
    t: "Submission & approval",
    d: "Track submissions, respond to comments, and manage revisions until consultants approve for release.",
  },
  {
    n: "07",
    t: "Fabrication release & verification",
    d: "Issue verified drawings to the shop and complete final checks for smooth fabrication and erection.",
  },
];

export function Workflow() {
  return (
    <section
      id="workflow"
      className="relative overflow-hidden bg-navy py-24 text-white md:py-28"
      style={{ background: "linear-gradient(180deg, oklch(0.16 0.05 255) 0%, oklch(0.14 0.045 255) 100%)" }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 grid-bg opacity-[0.14]"
        animate={{ opacity: [0.12, 0.18, 0.12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden opacity-70">
        <motion.div
          className="h-full w-full bg-gradient-to-r from-transparent via-primary to-transparent"
          animate={{ x: ["-30%", "130%"] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
          style={{ width: "40%" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          className="mb-12 text-center md:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-eyebrow mb-3 text-white/50">Workflow</div>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            The Steel Wave <span className="text-gradient">pipeline</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/55 md:text-base">
            Seven coordinated stages — from clarity on inputs to verified release for fabrication — with traceable checks
            and approvals at each step.
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            className="absolute left-0 right-0 top-[2.1rem] hidden h-px overflow-hidden lg:block"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-primary/80 to-transparent shadow-[0_0_20px_oklch(0.55_0.24_264_/_0.5)]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center" }}
            />
          </motion.div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-7 lg:gap-5">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <div className="relative mx-auto mb-4 h-16 w-16 md:h-[4.5rem] md:w-[4.5rem]">
                  <motion.div
                    className="absolute inset-0 rounded-full border border-primary/40"
                    animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.25 }}
                  />
                  <motion.div
                    className="relative flex h-full w-full items-center justify-center rounded-full border border-white/20 bg-white/[0.08] font-display text-sm font-bold text-white shadow-[0_0_30px_-5px_oklch(0.55_0.24_264_/_0.4)] backdrop-blur-sm md:text-base"
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  >
                    {s.n}
                  </motion.div>
                </div>
                <h3 className="font-display text-sm font-semibold leading-snug md:text-base">{s.t}</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/45">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
